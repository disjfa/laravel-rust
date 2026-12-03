use laravel::model::create;
use laravel::prelude::*;

use crate::events::BallotCast;
use crate::models::{Answer, Ballot, Phase, User, Vote};

#[laravel::input]
#[validate(authenticated)]
pub struct BallotForm {
    #[validate(required)]
    answer: Answer,
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    vote: Vote,
    Valid(form): Valid<BallotForm>,
) -> laravel::Result<Redirect> {
    let Some(chapter_id) = vote.current_chapter_id.filter(|_| vote.phase == Phase::Voting) else {
        return Ok(Redirect::back());
    };

    Ballot::first_or_create(
        Ballot::chapter_id.eq(chapter_id) & Ballot::user_id.eq(user.id),
        create!(Ballot {
            answer: form.answer,
            ..
        }),
    )
    .await?;

    BallotCast { vote_id: vote.id }.dispatch().await?;

    Ok(Redirect::back())
}
