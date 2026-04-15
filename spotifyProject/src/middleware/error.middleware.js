const globalErrorMiddleware = (err, req, res, next) => {
    console.error("❌ ERROR:", err.message);
    console.error(err.stack);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
        errors: err.errors || [],

        ...(process.env.NODE_ENV === "development" && {
            stack: err.stack,
        }),
    });
};

export default globalErrorMiddleware;