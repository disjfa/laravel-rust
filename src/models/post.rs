use laravel::auth::policy;
use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::str::Str;
use laravel::time::Timestamp;

use crate::models::User;

#[model]
pub struct Post {
    pub id: i64,
    pub user_id: i64,
    pub name: String,
    pub slug: String,
    pub description: String,
    #[default]
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<User>,
}

impl Post {
    pub async fn unique_slug(name: &str) -> laravel::Result<String> {
        let base = match name.ascii().slug() {
            slug if slug.is_empty() => "post".to_string(),
            slug => slug,
        };

        let mut slug = base.clone();
        let mut suffix = 2;

        while Post::query().filter(Post::slug.eq(&slug)).exists().await? {
            slug = format!("{base}-{suffix}");
            suffix += 1;
        }

        Ok(slug)
    }
}

pub struct PostPolicy;

#[policy]
impl PostPolicy {
    pub fn update(user: &User, post: &Post) -> bool {
        Self::owns(user, post)
    }

    pub fn delete(user: &User, post: &Post) -> bool {
        Self::owns(user, post)
    }
}

impl PostPolicy {
    fn owns(user: &User, post: &Post) -> bool {
        user.id == post.user_id
    }
}

#[factory(Post)]
pub struct PostFactory;

impl PostFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Post> {
        create!(Post {
            user: User::factory(),
            name: fake.sentence(),
            slug: fake.unique().slug(),
            description: fake.sentence(),
        })
    }

    pub fn published(self) -> Self {
        self.state(|post, _| post.published(true))
    }
}
