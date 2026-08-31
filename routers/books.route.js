import {Router} from "express";
import {addDate} from '../middlewares/simple.middleware.js';
import {borrowBookSchema,updateBookSchema,addBookSchema} from '../validators/books.validator.js'
import {addPicture,getAllBooks,getBookyById,addBook,
    updateBook,borrowBook,returnBook,deleteBook} from '../controllers/books.controller.js'
import {validateSchema} from '../middlewares/simple.middleware.js'
import multer from 'multer';

const bookRouter=Router();

const upload = multer({ dest: 'public/images/'});

bookRouter.get('/',addDate, getAllBooks)

bookRouter.post('/',validateSchema(addBookSchema), addBook)

bookRouter.post('/upload', upload.single('image'),addPicture)

bookRouter.delete('/:id',deleteBook)

bookRouter.get('/:id',addDate,getBookyById)

bookRouter.put('/:id',validateSchema(updateBookSchema),updateBook)


bookRouter.patch('/return/:id',returnBook)


bookRouter.patch('/borow/:id',validateSchema(borrowBookSchema),borrowBook)


export default bookRouter;





