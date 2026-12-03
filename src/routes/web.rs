use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::http::handlers::votes::{chapters, presentation};
use crate::http::handlers::{admin, auth, blog, home, play, posts, users, votes};
use crate::http::middleware::ensure_role;
use crate::models::Role;

pub fn routes(route: &mut Router) {
    route.get("/", home::show);
    route.get("/posts", blog::index);
    route.get("/posts/{post:slug}", blog::show);

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
    });

    route.middleware(Authenticate).group(|route| {
        route.get("/play", play::create);
        route.post("/play", play::store);
        route.get("/play/{vote:code}", play::show);
        route.post("/play/{vote:code}/ballots", play::ballots::store);

        route.post("/logout", auth::logout);

        route.middleware(ensure_role(Role::ADMIN)).group(|route| {
            route.get("/admin", admin::dashboard);
            route.get("/admin/posts", posts::index);
            route.get("/admin/posts/create", posts::create);
            route.post("/admin/posts", posts::store);
            route.get("/admin/posts/{post}/edit", posts::edit);
            route.put("/admin/posts/{post}", posts::update);
            route.delete("/admin/posts/{post}", posts::destroy);

            route.get("/admin/users", users::index);
            route.get("/admin/users/create", users::create);
            route.post("/admin/users", users::store);
            route.get("/admin/users/{user}/edit", users::edit);
            route.put("/admin/users/{user}", users::update);
            route.delete("/admin/users/{user}", users::destroy);

            route.get("/admin/votes", votes::index);
            route.get("/admin/votes/create", votes::create);
            route.post("/admin/votes", votes::store);
            route.get("/admin/votes/{vote}/edit", votes::edit);
            route.put("/admin/votes/{vote}", votes::update);
            route.delete("/admin/votes/{vote}", votes::destroy);

            route.scope_bindings().group(|route| {
                route.post("/admin/votes/{vote}/chapters", chapters::store);
                route.delete("/admin/votes/{vote}/chapters/{chapter}", chapters::destroy);
            });

            route.get("/admin/votes/{vote}/presentation", presentation::show);
            route.put("/admin/votes/{vote}/presentation", presentation::update);
            route.delete("/admin/votes/{vote}/presentation", presentation::destroy);
        });
    });

    route.fallback(async || laravel::abort(404));
}
