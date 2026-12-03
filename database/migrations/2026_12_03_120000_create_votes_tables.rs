use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("votes", |table| {
            table.id();
            table.foreign_id("user_id").constrained().cascade_on_delete();
            table.string("title");
            table.string("code").length(8).unique();
            table.string("phase").default("lobby");
            table.foreign_id("current_chapter_id").nullable();
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("chapters", |table| {
            table.id();
            table.foreign_id("vote_id").constrained().cascade_on_delete();
            table.integer("position");
            table.string("title");
            table.timestamps();

            table.index(["vote_id", "position"]);
        })
        .await?;

    tx.schema()
        .create("ballots", |table| {
            table.id();
            table.foreign_id("chapter_id").constrained().cascade_on_delete();
            table.string("voter").length(40);
            table.string("answer");
            table.timestamps();

            table.unique(["chapter_id", "voter"]);
        })
        .await
}
