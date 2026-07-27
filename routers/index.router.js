import { Router } from "express";
import bookRouter from './books.route.js';
import usersRouter from './users.route.js';
import {checkServerFromClient} from '../middlewares/simple.middleware.js'

const mainRouter = Router();



mainRouter.use('/books',checkServerFromClient, bookRouter);
mainRouter.use('/users',checkServerFromClient, usersRouter);

export default mainRouter;