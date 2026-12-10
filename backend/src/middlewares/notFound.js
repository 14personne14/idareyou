export const notFound = (req, res) => {
    res.status(404).json({
        status: 'ERROR',
        message: `Route not found: ${req.originalUrl}`,
    });
};
