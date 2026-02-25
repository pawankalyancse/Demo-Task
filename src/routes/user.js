const express = require('express');
const userRouter = express.Router();
const controllers = require('../controllers/user');
const { isAuthenticated, isAdmin } = require('../middlewares/auth');

userRouter.get('/', isAuthenticated, isAdmin, controllers.fetchUsers);
userRouter.post('/register', controllers.registerUser);
userRouter.post('/login', controllers.loginUser);

module.exports = userRouter;
