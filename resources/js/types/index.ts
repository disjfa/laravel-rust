export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    roles?: Role[];
}

export interface Role {
    id: number;
    name: string;
}

export interface Post {
    id: number;
    user_id: number;
    name: string;
    slug: string;
    description: string;
    published: boolean;
    created_at: string;
    updated_at: string;
    user?: User;
}

export interface PaginationLink {
    url: string | null;
    label: string;
    page?: number;
    active: boolean;
}

export interface Paginator<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: PaginationLink[];
    prev_page_url: string | null;
    next_page_url: string | null;
}

export type VotePhase = 'lobby' | 'voting' | 'results' | 'finished';
export type Answer = 'yes' | 'no';

export interface Vote {
    id: number;
    user_id: number;
    title: string;
    code: string;
    phase: VotePhase;
    current_chapter_id: number | null;
    created_at: string;
    updated_at: string;
    chapters_count?: number;
}

export interface Chapter {
    id: number;
    vote_id: number;
    position: number;
    title: string;
}

export interface Tally {
    chapter: Chapter;
    yes: number;
    no: number;
}

export interface Stage {
    phase: VotePhase;
    chapter: Chapter | null;
    position: number;
    total: number;
    ballots: number;
    results: Tally[];
}

export interface SharedProps {
    [key: string]: unknown;
    name: string;
    status: string | null;
    user: User | null;
    roles: string[];
}
