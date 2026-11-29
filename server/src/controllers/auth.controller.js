import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signToken, setAuthCookie, clearAuthCookie } from '../utils/token.js';

// What we are happy to show the browser about a user (never the password)
const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, role } = req.body;

  const exists = await User.findOne({ email });
  if (exists) throw new ApiError(409, 'An account with this email already exists');

  const user = await User.create({ name, email, password, phone, role });

  setAuthCookie(res, signToken(user._id));
  res.status(201).json({ success: true, user: publicUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // We must ask for the password explicitly because the model hides it
  const user = await User.findOne({ email }).select('+password');

  // Same message for "no such email" and "wrong password",
  // so strangers cannot find out which emails exist.
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Wrong email or password');
  }
  if (!user.isActive) throw new ApiError(403, 'This account is disabled');

  setAuthCookie(res, signToken(user._id));
  res.json({ success: true, user: publicUser(user) });
});

export const logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res);
  res.json({ success: true, message: 'Logged out' });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ success: true, user: publicUser(req.user) });
});