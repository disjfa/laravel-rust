use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::validation::invalid;

use crate::models::{Role, User, UserPolicy};

#[laravel::input]
#[validate(authenticated)]
pub struct StoreUser {
    #[validate(required, max_length(255))]
    name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email))]
    email: String,
    #[validate(required, password, confirmed)]
    password: Password,
    #[serde(default)]
    #[validate(bail, max_items(20), each(exists(Role::id)))]
    role_ids: Vec<i64>,
}

#[laravel::input]
#[validate(authenticated)]
pub struct UpdateUser {
    #[validate(required, max_length(255))]
    name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email, ignore = route("user")))]
    email: String,
    #[validate(password, confirmed)]
    password: Option<Password>,
    #[serde(default)]
    #[validate(bail, max_items(20), each(exists(Role::id)))]
    role_ids: Vec<i64>,
}

pub async fn index() -> laravel::Result<Page> {
    let users = User::query()
        .with(User::roles)
        .order_by(User::name.asc())
        .paginate(25)
        .await?
        .on_each_side(1);

    Ok(inertia::render("Admin/Users/Index", props! { users }))
}

pub async fn create() -> laravel::Result<Page> {
    let roles = Role::query().order_by(Role::name.asc()).get().await?;

    Ok(inertia::render("Admin/Users/Create", props! { roles }))
}

pub async fn store(Valid(form): Valid<StoreUser>) -> laravel::Result<Redirect> {
    let user = create!(User {
        name: form.name,
        email: form.email,
        password: &form.password,
        email_verified_at: laravel::now(),
    })
    .await?;

    user.roles().sync(&form.role_ids).await?;

    Ok(redirect!(index).with("status", "User created."))
}

pub async fn edit(mut user: User) -> laravel::Result<Page> {
    user.load(User::roles).await?;
    let roles = Role::query().order_by(Role::name.asc()).get().await?;

    Ok(inertia::render("Admin/Users/Edit", props! { user, roles }))
}

pub async fn update(
    Authenticated(admin): Authenticated<User>,
    mut user: User,
    Valid(form): Valid<UpdateUser>,
) -> laravel::Result<Redirect> {
    if admin.id == user.id {
        let admin_role = Role::named(Role::ADMIN).await?;

        if !form.role_ids.contains(&admin_role.id) {
            invalid!(role_ids => "You can't remove your own admin role.");
        }
    }

    update!(user {
        name: form.name,
        email: form.email,
    })
    .await?;

    if let Some(password) = &form.password {
        update!(user { password }).await?;
    }

    user.roles().sync(&form.role_ids).await?;

    Ok(redirect!(index).with("status", "User updated."))
}

pub async fn destroy(Authenticated(admin): Authenticated<User>, user: User) -> laravel::Result<Redirect> {
    admin.authorize(UserPolicy::delete, &user).await?;

    user.delete().await?;

    Ok(redirect!(index).with("status", "User deleted."))
}
