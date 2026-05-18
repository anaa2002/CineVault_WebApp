function sendErrorDev(err, res) {
  return res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    error: err,
    stack: err.stack,
  });
}

function sendErrorProd(err, res) {
  if (!err.isOperational) {
    err.status = "error";
    err.message = "Something went wrong!";
    err.statusCode = 500;
  }

  return res
    .status(err.statusCode)
    .json({ status: err.status, message: err.message });
}

function handleJWTError() {
  return {
    statusCode: 401,
    status: "fail",
    message: "Invalid token. Please log in again.",
    isOperational: true,
  };
}

function handleJWTExpiredError() {
  return {
    statusCode: 401,
    status: "fail",
    message: "Your session has expired. Please log in again.",
    isOperational: true,
  };
}

export default function errorMiddleware(err, req, res, next) {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal server error.";
  err.status = err.status || "error";

  if (err.name === "JsonWebTokenError") {
    err = handleJWTError();
  }

  if (err.name === "TokenExpiredError") {
    err = handleJWTExpiredError();
  }

  if (process.env.NODE_ENV === "production") return sendErrorProd(err, res);
  else return sendErrorDev(err, res);
}
