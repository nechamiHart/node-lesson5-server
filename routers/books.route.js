import {Router} from "express";
import {getAllBooks,getBookyById,addBook,
    updateBook,borrowBook,returnBook,deleteBook} from '../controllers/books.controller.js  '
const router=Router();

router.get('/', getAllBooks)

router.get('/:id',getBookyById)

router.post('/', addBook)


router.put('/:id',updateBook)

router.patch('/borow/:id',borrowBook)


router.patch('/return/:id',returnBook)


router.delete('/:id',deleteBook)

export default router;





