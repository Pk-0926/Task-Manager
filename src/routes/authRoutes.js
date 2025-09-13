const express = require('express');
const { register, login, registerValidator, loginValidator } = require('../controllers/authController');

const router = express.Router();

router.post('/register', registerValidator, register);
router.post('/login', loginValidator, login);

module.exports = router;


