export function notFound(req, res, next) {
  const error = new Error(`Route not found: ${req.originalUrl}`)
  error.statusCode = 404
  next(error)
}

export function errorHandler(error, req, res, _next) {
  const statusCode = error.statusCode || 500
  const response = {
    message: error.message || 'Internal server error.',
  }

  if (process.env.NODE_ENV !== 'production') {
    response.stack = error.stack
  }

  res.status(statusCode).json(response)
}
