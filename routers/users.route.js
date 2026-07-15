import { Router } from "express";
import {logUp,logIn,getAllUsers} from '../controllers/users.controller.js'

const router = Router();

router.post('/',logUp)

router.post('/:code',logIn)

router.get('/',getAllUsers)

export default router;

