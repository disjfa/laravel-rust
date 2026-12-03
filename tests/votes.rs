use app::events::{BallotCast, VoteAdvanced};
use app::models::{Answer, Ballot, Chapter, Phase, User, Vote};
use laravel::broadcast;
use laravel::model::create;
use laravel::testing::prelude::*;

async fn vote_with_chapters(owner: &User, titles: &[&str]) -> laravel::Result<Vote> {
    let vote = create!(Vote {
        user_id: owner.id,
        title: "Team decisions",
        code: "ABC123",
    })
    .await?;

    for (index, title) in titles.iter().enumerate() {
        create!(Chapter {
            vote_id: vote.id,
            position: index as i32 + 1,
            title: *title,
        })
        .await?;
    }

    Ok(vote)
}

async fn fresh(vote: &Vote) -> laravel::Result<Vote> {
    Vote::find_or_fail(vote.id).await
}

#[laravel::test]
async fn an_admin_creates_a_vote_and_adds_chapters(app: Application) -> laravel::Result<()> {
    let user = User::factory().admin().create().await?;

    app.post("/admin/votes")
        .acting_as(&user)
        .form([("title", "Team decisions")])
        .await
        .assert_redirect();

    let vote = Vote::first_where(Vote::user_id.eq(user.id))
        .await?
        .expect("vote created");
    assert_eq!(vote.phase, Phase::Lobby);
    assert_eq!(vote.code.len(), 6);

    app.post(format!("/admin/votes/{}/chapters", vote.id))
        .acting_as(&user)
        .form([("title", "Move standup to 10:00?")])
        .await
        .assert_redirect();

    let chapters = vote.ordered_chapters().await?;
    assert_eq!(chapters.len(), 1);
    assert_eq!(chapters[0].position, 1);

    Ok(())
}

#[laravel::test]
async fn the_presenter_steps_through_every_chapter_to_the_final_results(app: Application) -> laravel::Result<()> {
    let broadcasts = broadcast::fake();
    let user = User::factory().admin().create().await?;
    let vote = vote_with_chapters(&user, &["First?", "Second?"]).await?;
    let chapters = vote.ordered_chapters().await?;
    let advance = || {
        app.put(format!("/admin/votes/{}/presentation", vote.id))
            .acting_as(&user)
    };

    let expected = [
        (Phase::Voting, Some(chapters[0].id)),
        (Phase::Results, Some(chapters[0].id)),
        (Phase::Voting, Some(chapters[1].id)),
        (Phase::Results, Some(chapters[1].id)),
        (Phase::Finished, None),
    ];

    for (phase, chapter_id) in expected {
        advance().await.assert_redirect();

        let current = fresh(&vote).await?;
        assert_eq!((current.phase, current.current_chapter_id), (phase, chapter_id));
    }

    broadcasts.assert_broadcasted_times::<VoteAdvanced>(5);

    app.get(format!("/play/{}", vote.code))
        .acting_as(&user)
        .await
        .assert_inertia()
        .component("Play/Show")
        .equals("stage.phase", "finished")
        .has_count("stage.results", 2);

    Ok(())
}

#[laravel::test]
async fn a_voter_gets_one_ballot_per_chapter(app: Application) -> laravel::Result<()> {
    let broadcasts = broadcast::fake();
    let user = User::factory().admin().create().await?;
    let voter = User::factory().create().await?;
    let vote = vote_with_chapters(&user, &["First?"]).await?;

    app.put(format!("/admin/votes/{}/presentation", vote.id))
        .acting_as(&user)
        .await
        .assert_redirect();

    for answer in ["yes", "no"] {
        app.post(format!("/play/{}/ballots", vote.code))
            .acting_as(&voter)
            .form([("answer", answer)])
            .await
            .assert_redirect();
    }

    let ballots = Ballot::query().get().await?;
    assert_eq!(ballots.len(), 1);
    assert_eq!(ballots[0].answer, Answer::Yes);
    assert_eq!(ballots[0].user_id, voter.id);
    broadcasts.assert_broadcasted::<BallotCast>();

    app.get(format!("/play/{}", vote.code))
        .acting_as(&voter)
        .await
        .assert_inertia()
        .equals("answer", "yes")
        .equals("stage.phase", "voting");

    Ok(())
}

#[laravel::test]
async fn ballots_are_ignored_outside_the_voting_phase(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let vote = vote_with_chapters(&user, &["First?"]).await?;

    app.post(format!("/play/{}/ballots", vote.code))
        .acting_as(&user)
        .form([("answer", "yes")])
        .await
        .assert_redirect();

    assert_eq!(Ballot::query().count().await?, 0);

    Ok(())
}

#[laravel::test]
async fn only_the_owner_can_present_a_vote(app: Application) -> laravel::Result<()> {
    let owner = User::factory().admin().create().await?;
    let other = User::factory().admin().create().await?;
    let vote = vote_with_chapters(&owner, &["First?"]).await?;

    app.get(format!("/admin/votes/{}/presentation", vote.id))
        .acting_as(&other)
        .await
        .assert_forbidden();

    app.put(format!("/admin/votes/{}/presentation", vote.id))
        .acting_as(&other)
        .await
        .assert_forbidden();

    assert_eq!(fresh(&vote).await?.phase, Phase::Lobby);

    Ok(())
}

#[laravel::test]
async fn joining_uses_the_code_case_insensitively(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    vote_with_chapters(&user, &[]).await?;

    app.post("/play")
        .acting_as(&user)
        .form([("code", "abc123")])
        .await
        .assert_redirect_to("/play/ABC123");

    app.post("/play")
        .acting_as(&user)
        .from("/play")
        .form([("code", "NOPE00")])
        .await
        .assert_redirect_back_with_errors(&["code"]);

    Ok(())
}

#[laravel::test]
async fn guests_must_log_in_to_take_part(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let vote = vote_with_chapters(&user, &["First?"]).await?;

    app.get(format!("/play/{}", vote.code))
        .await
        .assert_redirect_to("/login");

    app.post(format!("/play/{}/ballots", vote.code))
        .form([("answer", "yes")])
        .await
        .assert_redirect_to("/login");

    assert_eq!(Ballot::query().count().await?, 0);

    Ok(())
}
