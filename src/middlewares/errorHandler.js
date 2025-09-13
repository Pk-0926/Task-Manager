function errorHandler(err, req, res, next) {
	// celebrate validation errors are handled by celebrate.errors before this
	const status = err.status || err.statusCode || 500;
	const response = {
		message: err.message || 'Internal Server Error',
	};
	if (process.env.NODE_ENV !== 'production' && err.stack) {
		response.stack = err.stack;
	}
	res.status(status).json(response);
}

module.exports = errorHandler;


