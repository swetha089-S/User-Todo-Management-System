const express = require('express');
const router = express.Router();
const { addTodo, getMyTodos } = require('../controllers/todo.controller');

router.post('/add-todo', addTodo);
router.get('/get-my-todo/:userId', getMyTodos);

module.exports = router;
