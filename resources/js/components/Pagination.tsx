import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

import { Button } from './ui/button';
import type { PaginationLink } from '../types';

interface Props {
    links: PaginationLink[];
}

export default function Pagination({ links }: Props) {
    if (links.length <= 3) {
        return null;
    }

    const previous = links[0];
    const next = links[links.length - 1];
    const pages = links.slice(1, -1);

    return (
        <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-1">
            <PageButton link={previous} label="Previous">
                <ChevronLeft />
                <span className="hidden sm:inline">Previous</span>
            </PageButton>

            {pages.map((link, index) =>
                link.url === null ? (
                    <span key={`gap-${index}`} className="px-2 text-sm text-muted-foreground">
                        …
                    </span>
                ) : (
                    <PageButton key={link.label} link={link} label={`Page ${link.label}`}>
                        {link.label}
                    </PageButton>
                ),
            )}

            <PageButton link={next} label="Next">
                <span className="hidden sm:inline">Next</span>
                <ChevronRight />
            </PageButton>
        </nav>
    );
}

function PageButton({ link, label, children }: { link: PaginationLink; label: string; children: ReactNode }) {
    const variant = link.active ? 'default' : 'ghost';

    if (link.url === null) {
        return (
            <Button variant="ghost" size="sm" disabled aria-label={label}>
                {children}
            </Button>
        );
    }

    return (
        <Button asChild variant={variant} size="sm">
            <Link
                href={link.url}

                aria-label={label}
                aria-current={link.active ? 'page' : undefined}
            >
                {children}
            </Link>
        </Button>
    );
}
