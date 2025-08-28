
import express, { Router } from 'express'
import { Jokes, SignIn, SignUp, TestApi } from '../Controller/User.controller.js';
const router=express.Router();

router.get('/test',TestApi)
router.get('/jokes',Jokes)
router.post('/signUp', SignUp)
router.post('/signIn', SignIn)
export default router;