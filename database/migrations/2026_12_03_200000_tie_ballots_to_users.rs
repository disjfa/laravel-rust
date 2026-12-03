use laravel::db::{self, AnyTransaction};

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    // Anonymous ballots can't be attributed to a user, so they are discarded.
    db::table("ballots").delete().await?;

    tx.schema()
        .alter("ballots", |table| {
            table
                .foreign_id("user_id")
                .after("chapter_id")
                .constrained()
                .cascade_on_delete();
            table.unique(["chapter_id", "user_id"]);
        })
        .await?;

    tx.schema()
        .alter("ballots", |table| {
            table.drop_unique(["chapter_id", "voter"]);
            table.drop_column("voter");
        })
        .await
}
