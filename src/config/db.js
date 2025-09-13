const mongoose = require('mongoose');

async function connectToDatabase(mongoUri) {
	if (!mongoUri) {
		throw new Error('MongoDB connection string (MONGODB_URI) is missing.');
	}

	mongoose.set('strictQuery', true);

	await mongoose.connect(mongoUri, {
		autoIndex: true,
	});

	mongoose.connection.on('connected', () => {
		console.log('MongoDB connected');
	});

	mongoose.connection.on('error', (err) => {
		console.error('MongoDB connection error:', err);
	});

	mongoose.connection.on('disconnected', () => {
		console.warn('MongoDB disconnected');
	});

	return mongoose.connection;
}

module.exports = { connectToDatabase };


