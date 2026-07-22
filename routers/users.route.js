import { Router } from "express";
import {addDate} from '../middlewares/simple.middleware.js';
import {logUp,logIn,getAllUsers} from '../controllers/users.controller.js'

const usersRouter = Router();

usersRouter.post('/',logUp)

usersRouter.get('/',addDate,getAllUsers)

usersRouter.post('/:code',logIn)


export default usersRouter;

