export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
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

export interface SharedProps {
    [key: string]: unknown;
    name: string;
    status: string | null;
    user: User | null;
}
