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

const getAllUser = async ()=>{
    const result = await pool.query(`
        SELECT * FROM books
        `
    )
    return result
}

export const bookService = {
    insertBookIntoDB,
    getAllUser,
}