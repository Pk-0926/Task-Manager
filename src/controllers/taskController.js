const { celebrate, Joi, Segments } = require('celebrate');
const Task = require('../models/Task');

const createTaskValidator = celebrate({
	[Segments.BODY]: Joi.object({
		title: Joi.string().max(200).required(),
		description: Joi.string().allow('').max(2000),
		dueDate: Joi.date().optional(),
		status: Joi.string().valid('todo', 'in_progress', 'done').optional(),
	}),
});

const updateTaskValidator = celebrate({
	[Segments.BODY]: Joi.object({
		title: Joi.string().max(200),
		description: Joi.string().allow('').max(2000),
		dueDate: Joi.date().allow(null),
		status: Joi.string().valid('todo', 'in_progress', 'done'),
	}).min(1),
});

async function createTask(req, res, next) {
	try {
		const { title, description, dueDate, status } = req.body;
		const task = await Task.create({
			title,
			description,
			dueDate,
			status,
			user: req.user.id,
		});
		return res.status(201).json(task);
	} catch (err) {
		return next(err);
	}
}

async function getTasks(req, res, next) {
	try {
		const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
		return res.json(tasks);
	} catch (err) {
		return next(err);
	}
}

async function getTaskById(req, res, next) {
	try {
		const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
		if (!task) return res.status(404).json({ message: 'Task not found' });
		return res.json(task);
	} catch (err) {
		return next(err);
	}
}

async function updateTask(req, res, next) {
	try {
		const updates = req.body;
		const task = await Task.findOneAndUpdate(
			{ _id: req.params.id, user: req.user.id },
			updates,
			{ new: true }
		);
		if (!task) return res.status(404).json({ message: 'Task not found' });
		return res.json(task);
	} catch (err) {
		return next(err);
	}
}

async function deleteTask(req, res, next) {
	try {
		const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
		if (!task) return res.status(404).json({ message: 'Task not found' });
		return res.json({ message: 'Task deleted' });
	} catch (err) {
		return next(err);
	}
}

module.exports = {
	createTask,
	getTasks,
	getTaskById,
	updateTask,
	deleteTask,
	createTaskValidator,
	updateTaskValidator,
};


