const supabase = require('../config/supabase');

exports.addTodo = async (req, res) => {
  const { title, description, userId } = req.body;

  if (!title || !userId)
    return res.status(400).json({ message: 'Title and userId required' });

  const { error } = await supabase.from('todos').insert([
    { title, description, user_id: userId }
  ]);

  if (error)
    return res.status(500).json({ message: error.message });

  res.status(201).json({ message: 'Todo added' });
};

exports.getMyTodos = async (req, res) => {
  const { userId } = req.params;

  const { data } = await supabase
    .from('todos')
    .select('*')
    .eq('user_id', userId);

  res.json(data);
};
