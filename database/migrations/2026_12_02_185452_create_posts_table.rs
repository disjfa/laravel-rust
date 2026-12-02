use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("posts", |table| {
            table.id();
            table.foreign_id("user_id").constrained().cascade_on_delete();
            table.string("name");
            table.string("slug").unique();
            table.string("description");
            table.boolean("published").default(false);
            table.timestamps();

            table.index(["published", "created_at"]);
        })
        .await
}
