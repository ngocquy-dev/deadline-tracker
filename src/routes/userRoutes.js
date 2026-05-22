const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { redirectIfAuthenticated } = require('../middleware/userMiddleware');

router.get('/register', redirectIfAuthenticated, userController.getRegister);
router.post('/register', redirectIfAuthenticated, userController.postRegister);
router.get('/login', redirectIfAuthenticated, userController.getLogin);
router.post('/login', redirectIfAuthenticated, userController.postLogin);
router.get('/logout', userController.logout);

module.exports = router;