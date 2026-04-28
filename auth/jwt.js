const jwt = require('jsonwebtoken');

const secret = 'fitnessTrackerSecret';

module.exports.createAccessToken = (user) => {
  const data = {
    id: user._id,
    email: user.email
  };
  return jwt.sign(data, secret, { expiresIn: '1d' });
};

module.exports.verify = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }


  if (token.startsWith('Bearer ')) {
    token = token.slice(7);
  }

  try {
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};