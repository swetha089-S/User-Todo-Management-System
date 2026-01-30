const express = require('express');
const router = express.Router();
const { signup, deleteUser } = require('../controllers/user.controller');

router.post('/signup', signup);
router.delete('/delete-user/:userId', deleteUser);

module.exports = router;
