export interface IBook {
    id: number,
    title: string,
    description: string,
    isbn: string,
    author: string,
    total_copies: number,
    available_copies: number,
    created_at: Date
}