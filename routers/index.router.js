import { Router } from "express";
import bookRouter from './books.route.js';
import usersRouter from './users.route.js';

const mainRouter = Router();

mainRouter.use('/books', bookRouter);
mainRouter.use('/users', usersRouter);

export default mainRouter;