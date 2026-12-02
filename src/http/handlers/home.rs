use laravel::inertia::{self, Page, props};

use crate::models::Post;

pub async fn show() -> laravel::Result<Page> {
    let posts = Post::query()
        .filter(Post::published.eq(true))
        .with(Post::user)
        .latest(Post::created_at)
        .limit(6)
        .get()
        .await?;

    Ok(inertia::render("Home", props! { posts }))
}
