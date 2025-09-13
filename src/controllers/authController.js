const { celebrate, Joi, Segments } = require('celebrate');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const registerValidator = celebrate({
	[Segments.BODY]: Joi.object({
		name: Joi.string().min(2).max(100).required(),
		email: Joi.string().email().required(),
		password: Joi.string().min(8).max(128).required(),
	}),
});

const loginValidator = celebrate({
	[Segments.BODY]: Joi.object({
		email: Joi.string().email().required(),
		password: Joi.string().min(8).required(),
	}),
});

async function register(req, res, next) {
	try {
		const { name, email, password } = req.body;
		const existing = await User.findOne({ email });
		if (existing) return res.status(409).json({ message: 'Email already registered' });
		const user = await User.create({ name, email, password });
		const token = generateToken({ id: user._id });
		return res.status(201).json({
			user: { id: user._id, name: user.name, email: user.email },
			token,
		});
	} catch (err) {
		return next(err);
	}
}

async function login(req, res, next) {
	try {
		const { email, password } = req.body;
		const user = await User.findOne({ email }).select('+password');
		if (!user) return res.status(401).json({ message: 'Invalid credentials' });
		const isMatch = await user.comparePassword(password);
		if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
		const token = generateToken({ id: user._id });
		return res.json({
			user: { id: user._id, name: user.name, email: user.email },
			token,
		});
	} catch (err) {
		return next(err);
	}
}

module.exports = { register, login, registerValidator, loginValidator };


