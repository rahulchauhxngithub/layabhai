// A small helper to throw errors that carry an HTTP status code.
// Example: throw new ApiError(404, 'Shop not found');
export class ApiError extends Error {
  constructor(statusCode, message, details) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.details = details;
  }
}
