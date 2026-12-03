pub mod ballots;

use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::events::VoteAdvanced;
use crate::models::{Answer, Ballot, User, Vote};

#[laravel::input]
#[validate(authenticated)]
pub struct JoinForm {
    #[transform(uppercase)]
    #[validate(required, exists(Vote::code))]
    code: String,
}

#[laravel::auth::page(home)]
pub async fn create() -> Page {
    inertia::render("Play/Join", props! {})
}

pub async fn store(Valid(form): Valid<JoinForm>) -> Redirect {
    Redirect::to(format!("/play/{}", form.code))
}

pub async fn show(Authenticated(user): Authenticated<User>, vote: Vote) -> laravel::Result<Page> {
    let user_id = user.id;
    let advanced = inertia::on(&VoteAdvanced { vote_id: vote.id })?;
    let current = vote.clone();
    let chapter_id = vote.current_chapter_id;

    Ok(inertia::render(
        "Play/Show",
        props! {
            vote => vote.title.clone(),
            stage => inertia::lazy(async move || current.stage().await).live(advanced.clone()),
            answer => inertia::lazy(async move || answer(chapter_id, user_id).await).live(advanced),
            code => vote.code,
        },
    ))
}

async fn answer(chapter_id: Option<i64>, user_id: i64) -> laravel::Result<Option<Answer>> {
    let Some(chapter_id) = chapter_id else {
        return Ok(None);
    };

    let ballot = Ballot::query()
        .filter(Ballot::chapter_id.eq(chapter_id))
        .filter(Ballot::user_id.eq(user_id))
        .first()
        .await?;

    Ok(ballot.map(|ballot| ballot.answer))
}
