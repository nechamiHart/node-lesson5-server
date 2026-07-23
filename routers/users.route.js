import { Router } from "express";
import {addDate} from '../middlewares/simple.middleware.js';
import {logUp,logIn,getAllUsers} from '../controllers/users.controller.js';
import { logUpSchema,loginSchema } from "../validators/users.validator.js";
import {validateSchema} from '../middlewares/simple.middleware.js'


const usersRouter = Router();

usersRouter.post('/',validateSchema(logUpSchema),logUp)

usersRouter.get('/',addDate,getAllUsers)

usersRouter.post('/login',validateSchema(loginSchema),logIn)


export default usersRouter;

