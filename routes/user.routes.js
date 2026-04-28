const express = require('express');
const router = express.Router();
const { register, login, getDetails } = require('../controllers/user.controller');
const { verify } = require('../auth/jwt');

router.post('/register', register);
router.post('/login', login);
router.get('/details', verify, getDetails);

module.exports = router;