use laravel::auth::{Authenticatable, RememberToken, policy};
use laravel::hash::PasswordHash;
use laravel::model::{BelongsToMany, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::Role;

#[model]
#[derive(Authenticatable)]
pub struct User {
    pub id: i64,
    pub name: String,
    pub email: String,
    pub email_verified_at: Option<Timestamp>,
    #[serde(skip)]
    pub password: PasswordHash,
    #[serde(skip)]
    pub remember_token: Option<RememberToken>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to_many]
    pub roles: BelongsToMany<Role>,
}

impl User {
    pub async fn has_role(&self, name: &str) -> laravel::Result<bool> {
        self.roles().query().filter(Role::name.eq(name)).exists().await
    }

    pub async fn role_names(&self) -> laravel::Result<Vec<String>> {
        self.roles().query().order_by(Role::name.asc()).pluck(Role::name).await
    }

    pub async fn assign_role(&self, name: &str) -> laravel::Result<()> {
        if !self.has_role(name).await? {
            self.roles().attach(&Role::named(name).await?).await?;
        }

        Ok(())
    }
}

pub struct UserPolicy;

#[policy]
impl UserPolicy {
    pub fn delete(user: &User, target: &User) -> bool {
        user.id != target.id
    }
}

#[factory(User)]
pub struct UserFactory;

impl UserFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<User> {
        create!(User {
            name: fake.name(),
            email: fake.unique().email(),
            email_verified_at: laravel::now(),
            password: "password",
        })
    }

    pub fn admin(self) -> Self {
        self.after_creating(|user| async move { user.assign_role(Role::ADMIN).await })
    }

    pub fn unverified(self) -> Self {
        self.state(|user, _| user.email_verified_at(None::<Timestamp>))
    }
}
