use laravel::broadcast::Channels;
use laravel::prelude::*;

use crate::models::{User, Vote};

pub fn routes(channel: &mut Channels) {
    channel.private("votes.{vote}.ballots", ballots);
}

async fn ballots(vote: Vote, Authenticated(user): Authenticated<User>) -> bool {
    vote.user_id == user.id
}
