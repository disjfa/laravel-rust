use laravel::auth::policy;
use laravel::model::{BelongsTo, HasMany, model};
use laravel::prelude::*;
use laravel::str;
use laravel::time::Timestamp;
use serde::{Deserialize, Serialize};

use crate::models::User;

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum Phase {
    Lobby,
    Voting,
    Results,
    Finished,
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum Answer {
    Yes,
    No,
}

#[model]
pub struct Vote {
    pub id: i64,
    pub user_id: i64,
    pub title: String,
    pub code: String,
    #[default]
    pub phase: Phase,
    pub current_chapter_id: Option<i64>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub chapters: HasMany<Chapter>,
}

#[model]
pub struct Chapter {
    pub id: i64,
    pub vote_id: i64,
    pub position: i32,
    pub title: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model]
pub struct Ballot {
    pub id: i64,
    pub chapter_id: i64,
    pub user_id: i64,
    pub answer: Answer,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<User>,
}

/// Everything a screen needs to render the current moment of a running vote.
#[derive(Serialize)]
pub struct Stage {
    pub phase: Phase,
    pub chapter: Option<Chapter>,
    pub position: usize,
    pub total: usize,
    pub ballots: u64,
    pub results: Vec<Tally>,
}

#[derive(Serialize)]
pub struct Tally {
    pub chapter: Chapter,
    pub yes: u64,
    pub no: u64,
}

impl Vote {
    pub async fn unique_code() -> laravel::Result<String> {
        loop {
            let code = str::random(6).to_uppercase();

            if !Vote::query().filter(Vote::code.eq(&code)).exists().await? {
                return Ok(code);
            }
        }
    }

    pub async fn ordered_chapters(&self) -> laravel::Result<Vec<Chapter>> {
        Chapter::query()
            .filter(Chapter::vote_id.eq(self.id))
            .order_by(Chapter::position.asc())
            .order_by(Chapter::id.asc())
            .get()
            .await
    }

    pub async fn stage(&self) -> laravel::Result<Stage> {
        let chapters = self.ordered_chapters().await?;
        let index = chapters
            .iter()
            .position(|chapter| Some(chapter.id) == self.current_chapter_id);

        let ballots = match self.current_chapter_id {
            Some(id) => Ballot::query().filter(Ballot::chapter_id.eq(id)).count().await?,
            None => 0,
        };

        let revealed: Vec<Chapter> = match (self.phase, index) {
            (Phase::Results, Some(index)) => vec![chapters[index].clone()],
            (Phase::Finished, _) => chapters.clone(),
            _ => Vec::new(),
        };

        let mut results = Vec::with_capacity(revealed.len());
        for chapter in revealed {
            results.push(Tally::count(chapter).await?);
        }

        Ok(Stage {
            phase: self.phase,
            chapter: index.map(|index| chapters[index].clone()),
            position: index.map_or(0, |index| index + 1),
            total: chapters.len(),
            ballots,
            results,
        })
    }
}

impl Tally {
    async fn count(chapter: Chapter) -> laravel::Result<Self> {
        let answered = |answer| {
            Ballot::query()
                .filter(Ballot::chapter_id.eq(chapter.id))
                .filter(Ballot::answer.eq(answer))
                .count()
        };

        let yes = answered(Answer::Yes).await?;
        let no = answered(Answer::No).await?;

        Ok(Self { chapter, yes, no })
    }
}

pub struct VotePolicy;

#[policy]
impl VotePolicy {
    pub fn manage(user: &User, vote: &Vote) -> bool {
        user.id == vote.user_id
    }
}
