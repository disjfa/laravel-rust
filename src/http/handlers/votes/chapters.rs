use laravel::model::create;
use laravel::prelude::*;

use crate::http::handlers::votes;
use crate::models::{Chapter, Phase, User, Vote, VotePolicy};

#[laravel::input(fills = Chapter)]
#[validate(authenticated)]
pub struct ChapterForm {
    #[validate(required, max_length(255))]
    pub title: String,
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    vote: Vote,
    Valid(form): Valid<ChapterForm>,
) -> laravel::Result<Redirect> {
    user.authorize(VotePolicy::manage, &vote).await?;
    ensure_editable(&vote)?;

    let position = Chapter::query().filter(Chapter::vote_id.eq(vote.id)).count().await? as i32 + 1;

    create!(Chapter {
        vote_id: vote.id,
        position,
        ..form
    })
    .await?;

    Ok(redirect!(votes::edit, &vote))
}

pub async fn destroy(
    Authenticated(user): Authenticated<User>,
    vote: Vote,
    chapter: Chapter,
) -> laravel::Result<Redirect> {
    user.authorize(VotePolicy::manage, &vote).await?;
    ensure_editable(&vote)?;

    chapter.delete().await?;

    Ok(redirect!(votes::edit, &vote))
}

/// Chapters are locked once a vote is running, so a voter's screen never points at a removed chapter.
fn ensure_editable(vote: &Vote) -> laravel::Result<()> {
    laravel::abort_unless(vote.phase == Phase::Lobby, 409)
}
