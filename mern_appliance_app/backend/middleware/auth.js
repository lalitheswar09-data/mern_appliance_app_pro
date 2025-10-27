const jwt = require('jsonwebtoken');
module.exports = function(req, res, next){
  const auth = req.headers['authorization'] || '';
  const token = auth.replace('Bearer ', '');
  if(!token) return res.status(401).json({ error: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');
    req.user = decoded.user;
    next();
  } catch(err) {
    return res.status(401).json({ error: 'Token is not valid' });
  }
};