export const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    const status = err.status || err.statusCode || 500;

    if (status >= 500) {
        console.error(err);
    }

    res.status(status).json({
        status: 'ERROR',
        message: status >= 500 ? 'An unexpected internal error occurred. Please try again later.' : err.message,
    });
};
