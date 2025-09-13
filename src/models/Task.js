const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
	{
		title: { type: String, required: true, trim: true, maxlength: 200 },
		description: { type: String, trim: true, maxlength: 2000 },
		dueDate: { type: Date },
		status: {
			type: String,
			enum: ['todo', 'in_progress', 'done'],
			default: 'todo',
		},
		user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
	},
	{ timestamps: true }
);

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;


