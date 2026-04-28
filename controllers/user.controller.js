const User = require('../models/User');
const bcrypt = require('bcrypt');
const { createAccessToken } = require('../auth/jwt');

// POST /users/register
module.exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();

    return res.status(201).json({ message: 'Registered Successfully' });
  } catch (err) {
    return res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

// POST /users/login
module.exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const accessToken = createAccessToken(user);
    return res.status(200).json({ access: accessToken });
  } catch (err) {
    return res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

// GET /users/details
module.exports.getDetails = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ user });
  } catch (err) {
    return res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};