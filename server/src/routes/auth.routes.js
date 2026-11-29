import { Router } from 'express';
import rateLimit from 'express-rate-limit';

import { register, login, logout, me } from '../controllers/auth.controller.js';
import { validate } from '../middleware/validate.js';
import { protect, restrictTo } from '../middleware/auth.js';
import { registerSchema, loginSchema } from '../validators/auth.validators.js';
import { env } from '../config/env.js';

const router = Router();

// A stricter limit for login and sign-up, so nobody can guess passwords all day
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: env.NODE_ENV === 'production' ? 20 : 200,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many attempts, please try again in a few minutes' },
});

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/logout', logout);
router.get('/me', protect, me);

// Practice route: only admins can open it. We use it to test roles.
router.get('/admin-check', protect, restrictTo('admin'), (req, res) => {
  res.json({ success: true, message: `Hello admin ${req.user.name}` });
});

export default router;