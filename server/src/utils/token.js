import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

const SEVEN_DAYS_SECONDS = 7 * 24 * 60 * 60;

// The "entry pass": a signed note saying who the user is.
export function signToken(userId) {
  return jwt.sign({ id: userId }, env.JWT_SECRET, { expiresIn: SEVEN_DAYS_SECONDS });
}

const isProd = env.NODE_ENV === 'production';

// We keep the pass in an httpOnly cookie, so JavaScript on the page
// (and any attacker script) cannot read it.
function cookieOptions() {
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: SEVEN_DAYS_SECONDS * 1000,
  };
}

export function setAuthCookie(res, token) {
  res.cookie('token', token, cookieOptions());
}

export function clearAuthCookie(res) {
  const { maxAge, ...options } = cookieOptions();
  res.clearCookie('token', options);
}