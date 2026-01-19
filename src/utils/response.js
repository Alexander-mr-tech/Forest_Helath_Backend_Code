// src/utils/response.js

// success response
export const success = (res, message, data, statusCode = 200) => {
  return res.status(statusCode).json({
    status: 'success',
    message,
    data,
  });
};

// error response
export const error = (res, message, statusCode = 400, details = '') => {
  return res.status(statusCode).json({
    status: 'error',
    message,
    details,
  });
};
