use app::models::{Role, User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn only_admins_can_open_the_admin_area(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let voter = User::factory().create().await?;

    app.get("/admin").acting_as(&admin).await.assert_ok();
    app.get("/admin/users").acting_as(&voter).await.assert_forbidden();
    app.get("/admin").acting_as(&voter).await.assert_forbidden();
    app.get("/play").acting_as(&voter).await.assert_ok();

    Ok(())
}

#[laravel::test]
async fn logging_in_sends_each_role_to_its_own_home(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let voter = User::factory().create().await?;

    app.post("/login")
        .form([("email", admin.email.as_str()), ("password", "password")])
        .await
        .assert_redirect_to("/admin");

    app.post("/login")
        .form([("email", voter.email.as_str()), ("password", "password")])
        .await
        .assert_redirect_to("/play");

    Ok(())
}

#[laravel::test]
async fn an_admin_creates_a_user_with_roles(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let role = Role::named(Role::ADMIN).await?;
    let role_id = role.id.to_string();

    app.post("/admin/users")
        .acting_as(&admin)
        .form([
            ("name", "Jane"),
            ("email", "Jane@Example.com"),
            ("password", "secret-pass-1"),
            ("password_confirmation", "secret-pass-1"),
            ("role_ids[]", role_id.as_str()),
        ])
        .await
        .assert_redirect();

    let user = User::first_where(User::email.eq("jane@example.com"))
        .await?
        .expect("user created");
    assert!(user.has_role(Role::ADMIN).await?);

    Ok(())
}

#[laravel::test]
async fn an_admin_keeps_their_own_admin_role_and_account(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;

    app.put(format!("/admin/users/{}", admin.id))
        .acting_as(&admin)
        .from(&format!("/admin/users/{}/edit", admin.id))
        .form([("name", admin.name.as_str()), ("email", admin.email.as_str())])
        .await
        .assert_redirect_back_with_errors(&["role_ids"]);

    assert!(admin.has_role(Role::ADMIN).await?);

    app.delete(format!("/admin/users/{}", admin.id))
        .acting_as(&admin)
        .await
        .assert_forbidden();

    Ok(())
}

#[laravel::test]
async fn removing_the_admin_role_revokes_access(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let other = User::factory().admin().create().await?;

    app.put(format!("/admin/users/{}", other.id))
        .acting_as(&admin)
        .form([("name", other.name.as_str()), ("email", other.email.as_str())])
        .await
        .assert_redirect();

    assert!(!other.has_role(Role::ADMIN).await?);
    app.get("/admin").acting_as(&other).await.assert_forbidden();

    Ok(())
}
