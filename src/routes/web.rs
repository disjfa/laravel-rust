use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::http::handlers::{admin, auth, blog, home, posts};

pub fn routes(route: &mut Router) {
    route.get("/", home::show);
    route.get("/posts", blog::index);
    route.get("/posts/{post:slug}", blog::show);

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
    });

    route.middleware(Authenticate).group(|route| {
        route.get("/admin", admin::dashboard);
        route.get("/admin/posts", posts::index);
        route.get("/admin/posts/create", posts::create);
        route.post("/admin/posts", posts::store);
        route.get("/admin/posts/{post}/edit", posts::edit);
        route.put("/admin/posts/{post}", posts::update);
        route.delete("/admin/posts/{post}", posts::destroy);
        route.post("/logout", auth::logout);
    });

    route.fallback(async || laravel::abort(404));
}
