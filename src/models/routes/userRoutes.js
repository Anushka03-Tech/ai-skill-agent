const express = require('express')
const { getAllUsers, registerController, loginController } = require('../../controllers/userController')

//router object
const router = express.Router()

//Get All Users
router.get('/ll-users',getAllUsers);

//create USER || PORT
router.post('/register',registerController);

//LOGIN || POST
router.post('/login',loginController);
module.exports = router;
