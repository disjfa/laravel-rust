use laravel::broadcast::Channel;
use laravel::inertia::{self, Page, props};
use laravel::model::update;
use laravel::prelude::*;
use laravel::url;

use crate::events::{BallotCast, VoteAdvanced};
use crate::models::{Ballot, Chapter, Phase, User, Vote, VotePolicy};

pub async fn show(Authenticated(user): Authenticated<User>, vote: Vote) -> laravel::Result<Page> {
    user.authorize(VotePolicy::manage, &vote).await?;

    let join_url = url::to(&format!("/play/{}", vote.code));
    let advanced = inertia::on(&VoteAdvanced { vote_id: vote.id })?;
    let ballots = inertia::on_channel::<BallotCast>(Channel::private(format!("votes.{}.ballots", vote.id))?);
    let current = vote.clone();

    Ok(inertia::render(
        "Admin/Votes/Present",
        props! {
            join_url,
            stage => inertia::lazy(async move || current.stage().await)
                .live(advanced)
                .live(ballots),
            vote,
        },
    ))
}

/// Moves the vote one step forward: lobby → voting → results → next chapter … → finished.
pub async fn update(Authenticated(user): Authenticated<User>, mut vote: Vote) -> laravel::Result<Redirect> {
    user.authorize(VotePolicy::manage, &vote).await?;

    let next_chapter = || async {
        let after = match vote.current_chapter_id {
            Some(id) => Chapter::find_or_fail(id).await?.position,
            None => 0,
        };

        Chapter::query()
            .filter(Chapter::vote_id.eq(vote.id))
            .filter(Chapter::position.gt(after))
            .order_by(Chapter::position.asc())
            .first()
            .await
    };

    match (vote.phase, next_chapter().await?) {
        (Phase::Lobby | Phase::Results, Some(chapter)) => {
            update!(vote {
                phase: Phase::Voting,
                current_chapter_id: Some(chapter.id),
            })
            .await?;
        }
        (Phase::Voting, _) => {
            update!(vote { phase: Phase::Results }).await?;
        }
        (Phase::Results, None) => {
            update!(vote {
                phase: Phase::Finished,
                current_chapter_id: None::<i64>,
            })
            .await?;
        }
        (Phase::Lobby, None) => {
            return Ok(Redirect::back().with("status", "Add at least one chapter before starting."));
        }
        (Phase::Finished, _) => return Ok(Redirect::back()),
    }

    VoteAdvanced { vote_id: vote.id }.dispatch().await?;

    Ok(Redirect::back())
}

/// Clears every ballot and sends the vote back to the lobby so it can be run again.
pub async fn destroy(Authenticated(user): Authenticated<User>, mut vote: Vote) -> laravel::Result<Redirect> {
    user.authorize(VotePolicy::manage, &vote).await?;

    let chapter_ids = Chapter::query()
        .filter(Chapter::vote_id.eq(vote.id))
        .pluck(Chapter::id)
        .await?;

    Ballot::query()
        .filter(Ballot::chapter_id.is_in(chapter_ids))
        .delete()
        .await?;

    update!(vote {
        phase: Phase::Lobby,
        current_chapter_id: None::<i64>,
    })
    .await?;

    VoteAdvanced { vote_id: vote.id }.dispatch().await?;

    Ok(Redirect::back())
}
