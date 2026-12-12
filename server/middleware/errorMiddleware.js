// Central error handling + 404 handler for the FixFlow API.
// Every controller forwards errors with next(err); they all land here and
// become a consistent JSON response: { success: false, message }.

const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

// Escape arbitrary user text before it is used inside a RegExp (search input).
const escapeRegExp = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Server Error';

  // Mongoose schema validation failed
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  }

  // Malformed MongoDB ObjectId (e.g. GET /api/complaints/abc)
  if (err.name === 'CastError') {
    statusCode = 404;
    message = `Resource not found with id of ${err.value}`;
  }

  // Duplicate key (11000)
  if (err.code === 11000) {
    statusCode = 400;
    message = 'Duplicate field value entered';
  }

  if (statusCode === 500 && process.env.NODE_ENV !== 'production') {
    console.error(err);
  }

  res.status(statusCode).json({ success: false, message });
};

// Validates create/update complaint payloads BEFORE they reach the controller.
// On update (partial), only the fields that are present are checked.
const validateComplaint = (req, res, next) => {
  const isUpdate = req.method === 'PUT' || req.method === 'PATCH';
  const body = req.body || {};
  const errors = [];

  const requiredString = (field) => {
    if (isUpdate && body[field] === undefined) return;
    if (typeof body[field] !== 'string' || !body[field].trim()) {
      errors.push(`${field} is required`);
    }
  };

  const optionalEnum = (field, allowed) => {
    if (body[field] !== undefined && !allowed.includes(body[field])) {
      errors.push(`${field} must be one of: ${allowed.join(', ')}`);
    }
  };

  const CATEGORIES = ['Electrical', 'Plumbing', 'Furniture', 'Cleaning', 'Other'];
  const LEVELS = ['High', 'Medium', 'Low'];
  const STATUSES = ['open', 'in-progress', 'resolved'];

  requiredString('title');
  requiredString('description');
  requiredString('category');
  requiredString('location');
  requiredString('impact');
  requiredString('urgency');

  optionalEnum('category', CATEGORIES);
  optionalEnum('impact', LEVELS);
  optionalEnum('urgency', LEVELS);
  optionalEnum('priority', LEVELS);
  optionalEnum('status', STATUSES);

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: errors.join(', ') });
  }

  next();
};

module.exports = { notFound, errorHandler, validateComplaint, escapeRegExp };
