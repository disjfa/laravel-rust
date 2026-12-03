mod handle_inertia_requests;

use laravel::auth::Auth;
use laravel::http::{Next, middleware};
use laravel::prelude::*;

pub use handle_inertia_requests::HandleInertiaRequests;

use crate::models::User;

#[middleware]
pub async fn example_middleware(request: Request, next: Next) -> Response {
    next.run(request).await
}

#[middleware]
pub async fn ensure_role(
    auth: Auth<User>,
    request: Request,
    next: Next,
    role: &'static str,
) -> laravel::Result<Response> {
    let allowed = match auth.user().await? {
        Some(user) => user.has_role(role).await?,
        None => false,
    };

    laravel::abort_unless(allowed, 403)?;

    Ok(next.run(request).await)
}
