import { ApiError } from '../utils/ApiError.js';

// Checks the incoming data against a Zod schema before our code touches it.
// Like a gatekeeper who checks the form is filled correctly.
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
    return next(new ApiError(400, 'Please check your details', details));
  }

  req.body = result.data; // cleaned data (trimmed, lowercase email, defaults added)
  next();
};