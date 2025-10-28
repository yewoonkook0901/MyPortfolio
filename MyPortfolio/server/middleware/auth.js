
import jwt from 'jsonwebtoken';

export function protect(req, res, next) {
  
  const bearer = req.headers.authorization?.startsWith('Bearer ');
  const token = bearer ? req.headers.authorization.split(' ')[1] : req.cookies?.token;

  if (!token) return res.status(401).json({ message: 'Not authorized, no token' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id, email: decoded.email }; 
  } catch (e) {
    return res.status(401).json({ message: 'Token invalid or expired' });
  }
}
