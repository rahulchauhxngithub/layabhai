import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// protect: "Show your entry pass." Only logged-in people may continue.
export const protect = asyncHandler(async (req, res, next) => {
  let token = req.cookies?.token;

  const header = req.headers.authorization;
  if (!token && header && header.startsWith('Bearer ')) {
    token = header.slice(7);
  }

  if (!token) throw new ApiError(401, 'Please log in first');

  let payload;
  try {
    payload = jwt.verify(token, env.JWT_SECRET);
  } catch {
    throw new ApiError(401, 'Your session has ended, please log in again');
  }

  const user = await User.findById(payload.id);
  if (!user || !user.isActive) {
    throw new ApiError(401, 'This account was not found or is disabled');
  }

  req.user = user;
  next();
});

// restrictTo: "Only these kinds of people may enter this room."
// Always use it after protect.
export const restrictTo =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new ApiError(403, 'You are not allowed to do this'));
    }
    next();
  };