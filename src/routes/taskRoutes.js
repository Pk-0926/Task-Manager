const express = require('express');
const auth = require('../middlewares/auth');
const {
	createTask,
	getTasks,
	getTaskById,
	updateTask,
	deleteTask,
	createTaskValidator,
	updateTaskValidator,
} = require('../controllers/taskController');

const router = express.Router();

router.use(auth);

router.post('/', createTaskValidator, createTask);
router.get('/', getTasks);
router.get('/:id', getTaskById);
router.patch('/:id', updateTaskValidator, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;


