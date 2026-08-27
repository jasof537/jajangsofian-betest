const { verifyToken } = require('../utils/jwt');
module.exports = (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return res.status(401).json({ message: 'Authorization header JWT is required' });
  try { req.auth = verifyToken(header.slice(7)); next(); }
  catch { return res.status(401).json({ message: 'Invalid or expired JWT' }); }
};
