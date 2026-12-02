use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Post, PostPolicy, User};

#[laravel::input(fills = Post)]
#[validate(authenticated)]
pub struct PostForm {
    #[validate(required, max_length(255))]
    pub name: String,
    #[validate(required, max_length(255))]
    pub description: String,
    #[serde(default)]
    pub published: bool,
}

pub async fn index(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let posts = Post::query()
        .filter(Post::user_id.eq(user.id))
        .latest(Post::created_at)
        .get()
        .await?;

    Ok(inertia::render("Admin/Posts/Index", props! { posts }))
}

pub async fn create() -> Page {
    inertia::render("Admin/Posts/Create", props! {})
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(form): Valid<PostForm>,
) -> laravel::Result<Redirect> {
    let slug = Post::unique_slug(&form.name).await?;

    create!(Post {
        user: &user,
        slug,
        ..form
    })
    .await?;

    Ok(redirect!(index).with("status", "Post created."))
}

pub async fn edit(Authenticated(user): Authenticated<User>, post: Post) -> laravel::Result<Page> {
    user.authorize(PostPolicy::update, &post).await?;

    Ok(inertia::render("Admin/Posts/Edit", props! { post }))
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    mut post: Post,
    Valid(form): Valid<PostForm>,
) -> laravel::Result<Redirect> {
    user.authorize(PostPolicy::update, &post).await?;

    update!(post { ..form }).await?;

    Ok(redirect!(index).with("status", "Post updated."))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, post: Post) -> laravel::Result<Redirect> {
    user.authorize(PostPolicy::delete, &post).await?;

    post.delete().await?;

    Ok(redirect!(index).with("status", "Post deleted."))
}
