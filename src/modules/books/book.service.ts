import { pool } from "../../config/db";
import { IBook } from "./book.interface";

const insertBookIntoDB = async (payload: IBook) => {
    const {
        title,
        description,
        isbn,
        author,
        total_copies,
        available_copies
    } = payload

    const result = await pool.query(`
        INSERT INTO books (title, description, isbn, author, total_copies,available_copies) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`, [title,description,isbn,author,total_copies,available_copies]
    )
    return result.rows[0]
}

const getAllBooks = async (search: string)=>{
    let sql = `SELECT * FROM books`;
    let params: any[] = []
    if(search){
        sql = `SELECT * FROM books WHERE title ILIKE $1 OR description ILIKE $1`;
        params = [`%${search}%`]
    }
    const result = await pool.query(sql, params)
    return result
}

const getSingleBook = async (id: string)=>{
    const result = await pool.query(`
        SELECT * FROM books WHERE id = $1
        `,[id]
    )
    return result
}

const updateBook = async(id: string, payload: Partial<IBook>)=>{
    const {
        title,
        description,
        isbn,
        author,
        total_copies,
        available_copies
    } = payload

    const result = await pool.query(`
        UPDATE books 
        SET 
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        isbn = COALESCE($3, isbn),
        author = COALESCE($4, author),
        total_copies = COALESCE($5, total_copies),
        available_copies = COALESCE($6, available_copies),
        updated_at = NOW()
        WHERE id =$7 RETURNING *
        `, [title??null, description??null, isbn??null, author??null, total_copies??null, available_copies??null, id]
    )
    return result
}

const deleteBook = async (id:string)=>{
    const result = await pool.query(`
        DELETE FROM books WHERE id = $1
        `,[id]
    )
    return result
}

export const bookService = {
    insertBookIntoDB,
    getAllBooks,
    updateBook,
    getSingleBook,
    deleteBook,
}