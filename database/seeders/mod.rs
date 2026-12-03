use laravel::db::seeder;
use laravel::model::create;

use crate::models::{Post, Role, User};

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    let user = User::first_or_create(
        User::email.eq("test@example.com"),
        create!(User {
            name: "Test User",
            email_verified_at: laravel::now(),
            password: "password",
            ..
        }),
    )
    .await?;

    user.assign_role(Role::ADMIN).await?;

    for number in 1..=5 {
        User::first_or_create(
            User::email.eq(format!("voter{number}@example.com")),
            create!(User {
                name: format!("Voter {number}"),
                email_verified_at: laravel::now(),
                password: "password",
                ..
            }),
        )
        .await?;
    }

    if Post::query().filter(Post::user_id.eq(user.id)).count().await? == 0 {
        create!([
            Post {
                user: &user,
                name: "Welcome to the admin",
                slug: "welcome-to-the-admin",
                description: "This post is published and appears on the public posts page.",
                published: true,
            },
            Post {
                user: &user,
                name: "Building with Inertia",
                slug: "building-with-inertia",
                description: "Server-driven pages keep the Rust backend in charge of every response.",
                published: true,
            },
            Post {
                user: &user,
                name: "Draft ideas",
                slug: "draft-ideas",
                description: "Only published posts are visible outside the admin area.",
            },
        ])
        .await?;

        Post::factory()
            .published()
            .count(24)
            .for_(Post::user, &user)
            .create()
            .await?;
    }

    Ok(())
}
