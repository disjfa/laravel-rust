export function formatDate(value: string, month: 'short' | 'long' = 'short') {
    return new Intl.DateTimeFormat('en', { month, day: 'numeric', year: 'numeric' }).format(new Date(value));
}
