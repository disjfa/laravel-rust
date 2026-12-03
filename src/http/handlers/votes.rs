pub mod chapters;
pub mod presentation;

use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{User, Vote, VotePolicy};

#[laravel::input(fills = Vote)]
#[validate(authenticated)]
pub struct VoteForm {
    #[validate(required, max_length(255))]
    pub title: String,
}

pub async fn index(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let votes = Vote::query()
        .filter(Vote::user_id.eq(user.id))
        .with_count(Vote::chapters)
        .latest(Vote::created_at)
        .get()
        .await?;

    Ok(inertia::render("Admin/Votes/Index", props! { votes }))
}

pub async fn create() -> Page {
    inertia::render("Admin/Votes/Create", props! {})
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(form): Valid<VoteForm>,
) -> laravel::Result<Redirect> {
    let code = Vote::unique_code().await?;

    let vote = create!(Vote {
        user_id: user.id,
        code,
        ..form
    })
    .await?;

    Ok(redirect!(edit, &vote).with("status", "Vote created. Add the chapters to vote on."))
}

pub async fn edit(Authenticated(user): Authenticated<User>, vote: Vote) -> laravel::Result<Page> {
    user.authorize(VotePolicy::manage, &vote).await?;

    let chapters = vote.ordered_chapters().await?;

    Ok(inertia::render("Admin/Votes/Edit", props! { vote, chapters }))
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    mut vote: Vote,
    Valid(form): Valid<VoteForm>,
) -> laravel::Result<Redirect> {
    user.authorize(VotePolicy::manage, &vote).await?;

    update!(vote { ..form }).await?;

    Ok(redirect!(edit, &vote).with("status", "Vote updated."))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, vote: Vote) -> laravel::Result<Redirect> {
    user.authorize(VotePolicy::manage, &vote).await?;

    vote.delete().await?;

    Ok(redirect!(index).with("status", "Vote deleted."))
}
