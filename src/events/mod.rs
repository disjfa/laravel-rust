use laravel::event::Event;

#[derive(Event)]
pub struct ExampleEvent {
    pub id: u64,
}

/// Every screen following a vote refreshes when the presenter moves it to its next step.
#[derive(Event)]
#[event(broadcast(public = "votes.{vote_id}"))]
pub struct VoteAdvanced {
    pub vote_id: i64,
}

/// Only the presenter sees ballots arrive, so voters can't watch the count before the reveal.
#[derive(Event)]
#[event(broadcast(private = "votes.{vote_id}.ballots"))]
pub struct BallotCast {
    pub vote_id: i64,
}
