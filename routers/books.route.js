import {Router} from "express";
import {getAllBooks,getBookyById,addBook,
    updateBook,borrowBook,returnBook,deleteBook} from '../controllers/books.controller.js'

const bookRouter=Router();


bookRouter.get('/', getAllBooks)

bookRouter.post('/', addBook)


bookRouter.delete('/:id',deleteBook)


bookRouter.get('/:id',getBookyById)


bookRouter.put('/:id',updateBook)


bookRouter.patch('/return/:id',returnBook)


bookRouter.patch('/borow/:id',borrowBook)


export default bookRouter;





