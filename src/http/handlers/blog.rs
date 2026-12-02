use laravel::inertia::{self, Page, props};

use crate::models::Post;

pub async fn index() -> laravel::Result<Page> {
    let posts = Post::query()
        .filter(Post::published.eq(true))
        .with(Post::user)
        .order_by(Post::created_at.desc())
        .order_by(Post::id.desc())
        .paginate(9)
        .await?
        .on_each_side(1);

    Ok(inertia::render("Posts/Index", props! { posts }))
}

pub async fn show(mut post: Post) -> laravel::Result<Page> {
    laravel::abort_unless(post.published, 404)?;

    post.load(Post::user).await?;

    Ok(inertia::render("Posts/Show", props! { post }))
}
