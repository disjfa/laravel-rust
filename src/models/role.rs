use laravel::model::{create, model};
use laravel::time::Timestamp;

#[model]
pub struct Role {
    pub id: i64,
    pub name: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl Role {
    pub const ADMIN: &str = "admin";

    pub async fn named(name: &str) -> laravel::Result<Role> {
        Role::first_or_create(Role::name.eq(name), create!(Role { .. })).await
    }
}
