use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::models::{Post, User};

#[laravel::auth::page(home)]
pub async fn dashboard(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let posts = Post::query().filter(Post::user_id.eq(user.id)).get().await?;

    let post_count = posts.len();
    let published_count = posts.iter().filter(|post| post.published).count();

    Ok(inertia::render(
        "Admin/Dashboard",
        props! { post_count, published_count },
    ))
}
