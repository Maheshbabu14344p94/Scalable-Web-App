const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const { registerValidators, loginValidators } = require('../validators/authValidators');

router.post('/register', registerValidators, register);
router.post('/login', loginValidators, login);

module.exports = router;   // <-- MUST EXIST
