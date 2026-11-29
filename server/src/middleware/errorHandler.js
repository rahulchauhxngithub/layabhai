import { env } from '../config/env.js';

// One place where every error ends up and becomes a clean reply.
export function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Something went wrong';
  let details = err.details;

  // Mongoose: a field failed its rules
  if (err.name === 'ValidationError' && err.errors) {
    statusCode = 400;
    message = 'Some fields are not valid';
    details = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
  }

  // Mongoose: a bad id such as /shops/abc
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}`;
  }

  // MongoDB: a value that must be unique already exists (e.g. same email)
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0];
    message = field ? `${field} already exists` : 'Duplicate value';
  }

  // Never show internal details of unexpected errors in production
  if (statusCode === 500 && env.NODE_ENV === 'production') {
    message = 'Something went wrong';
    details = undefined;
  }

  if (statusCode === 500) console.error(err);

  res.status(statusCode).json({
    success: false,
    message,
    ...(details ? { details } : {}),
    ...(env.NODE_ENV !== 'production' && statusCode === 500
      ? { stack: err.stack }
      : {}),
  });
}
