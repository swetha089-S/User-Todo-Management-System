const express = require('express');
require('dotenv').config();

const userRoutes = require('./routes/user.routes');
const todoRoutes = require('./routes/todo.routes');

const app = express();
app.use(express.json());

app.use(userRoutes);
app.use(todoRoutes);

app.listen(process.env.PORT, () => {
  console.log('Server running on port ' + process.env.PORT);
});
