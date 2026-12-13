export const successResponse = (res, data, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    status: statusCode,
    data,
  });
};

export const errorResponse = (
  res,
  message = "Internal server error",
  statusCode = 500,
  errors = null,
) => {
  return res.status(statusCode).json({
    success: false,
    status: statusCode,
    message,
    errors,
  });
};
