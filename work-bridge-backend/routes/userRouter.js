import express from 'express';
import {loginUser, signup} from '../controllers/userController.js';         
import { validateLogin, validateSignup } from '../validators/authValidator.js';

const router = express.Router();

router.post('/login',validateLogin, loginUser);
router.post('/signup',validateSignup, signup);

export default router;