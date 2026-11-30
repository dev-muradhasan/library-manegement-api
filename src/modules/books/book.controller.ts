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
        const search = req.query.search
        const result = await bookService.getAllBooks(search as string)
        if (result.rowCount === 0) {
            res.status(404).send({
                success: false,
                message: "Book not found!!",
            })
        }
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

const getSingleBook: RequestHandler = async (req, res) => {
    try {
        const {id} = req.params
        const result = await bookService.getSingleBook(id as string)
        if (result.rowCount === 0) {
            res.status(404).send({
                success: false,
                message: "Book not found!!",
            })
        }
        res.status(200).send({
            success: true,
            message: 'Book retrieved successfully!',
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).send({
            success: false,
            message: error?.message,
            error: error
        })
    }
}


const updateBook: RequestHandler = async (req, res) => {
    try {
        const {id} = req.params
        const result = await bookService.updateBook(id as string, req.body)
        if (result.rowCount === 0) {
            res.status(404).send({
                success: false,
                message: "Book not found!!",
            })
        }
        res.status(200).send({
            success: true,
            message: 'Book updated successfully!',
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).send({
            success: false,
            message: error?.message,
            error: error
        })
    }
}

const deleteBook: RequestHandler = async (req, res) => {
    try {
        const { id } = req.params
        const result = await bookService.deleteBook(id as string)
        if (result.rowCount === 0) {
            res.status(404).send({
                success: false,
                message: "Book not found!!",
            })
        }
        res.status(200).send({
            success: true,
            message: 'Book deleted successfully!',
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
    updateBook,
    getSingleBook,
    deleteBook
}