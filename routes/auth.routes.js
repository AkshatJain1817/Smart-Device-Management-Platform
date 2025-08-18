import express from 'express';
import { Signup, Login} from '../controllers/auth.controllers.js';
import { validate } from '../middleware/validate.middleware.js';
import { signupSchema, loginSchema } from '../validators/auth.validators.js';

const router = express.Router();

router.post('/signup',validate(signupSchema), Signup);
router.post('/login',validate(loginSchema), Login);

export default router;