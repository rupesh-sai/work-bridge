class AppError extends Error {
  constructor(message, statusCode) {
    if (!message || typeof message !== 'string') {
      throw new Error('AppError: "message" must be a non-empty string');
    }

    if (!statusCode || typeof statusCode !== 'number') {
      throw new Error('AppError: "statusCode" must be a valid number');
    }

    super(message);
    this.statusCode = statusCode;

      // Capture stack trace excluding this constructor function
    Error.captureStackTrace(this, this.constructor);

  }
}

export default AppError;
