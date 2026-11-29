// Wraps an async route so any error goes to our error handler
// instead of crashing the server.
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
