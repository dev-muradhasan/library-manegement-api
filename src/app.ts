import express, { urlencoded } from "express"
import cors from "cors"
import authRouter from "./modules/auth/auth.routes";
import bookRouter from "./modules/books/book.routes";
import globalErrorHandler from "./middlewares/globalErrorHandler";
const app = express();

app.use(cors({ origin: "http://localhost:3000" }))
app.use(express.json())
app.use(urlencoded({extended: true}))


app.use("/api/auth", authRouter)
app.use("/api/book", bookRouter)

app.use(globalErrorHandler)

app.get('/', (req, res) => {
    res.status(200).send({
        success: true,
        message: "This is root",
        author: "Murad Hasan"
    });
});

export default app