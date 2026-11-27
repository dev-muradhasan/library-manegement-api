import { RequestHandler } from "express";
import { bookService } from "./book.service";

const createBook: RequestHandler = async (req, res)=>{
    try {
        const result = await bookService.insertBookIntoDB(req.body)
        res.status(201).send({
            success: true,
            message: 'Book created successfully!',
            data: result
        })
    } catch (error: any) {
        res.status(500).send({
            success: false,
            message: error?.message,
            error: error
        })
    }
}

const getAllBooks: RequestHandler = async (req, res) => {
    try {
        const result = await bookService.getAllUser()
        res.status(200).send({
            success: true,
            message: 'Books retrieved successfully!',
            data: result.rows
        })
    } catch (error: any) {
        res.status(500).send({
            success: false,
            message: error?.message,
            error: error
        })
    }
}

export const bookController = {
    createBook,
    getAllBooks,
}