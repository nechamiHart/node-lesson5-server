import { Router } from "express";
import {logUp,logIn,getAllUsers} from '../controllers/users.controller.js'

const usersRouter = Router();

usersRouter.post('/',logUp)

usersRouter.get('/',getAllUsers)

usersRouter.post('/:code',logIn)


export default usersRouter;

