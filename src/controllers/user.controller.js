const supabase = require('../config/supabase');

exports.signup = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ message: 'All fields are required' });

  const { data: existingUser } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single();

  if (existingUser)
    return res.status(409).json({ message: 'Email already exists' });

  const { error } = await supabase.from('users').insert([
    { name, email, password }
  ]);

  if (error)
    return res.status(500).json({ message: error.message });

  res.status(201).json({ message: 'User registered successfully' });
};

exports.deleteUser = async (req, res) => {
  const { userId } = req.params;

  if (!userId)
    return res.status(400).json({ message: 'User ID required' });

  const { data: user } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (!user)
    return res.status(404).json({ message: 'User not found' });

  const { error } = await supabase
    .from('users')
    .delete()
    .eq('id', userId);

  if (error)
    return res.status(500).json({ message: error.message });

  res.json({ message: 'User deleted successfully (todos auto-deleted)' });
};
