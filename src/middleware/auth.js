import { verifyToken } from '../utils/jwt.js';

export const authenticate = (req, res, next) => {
  try {
    // Extract Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authentication required. Please provide a valid Bearer token.' });
    }

    // Extract Bearer token
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Authentication token is missing.' });
    }

    // Verify token using utility
    const decoded = verifyToken(token);

    // Attach decoded user to the request object
    req.user = decoded;
    
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};
