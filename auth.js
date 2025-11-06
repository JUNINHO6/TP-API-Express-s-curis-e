import jwt from 'jsonwebtoken';

export function auth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ 
      error: 'Missing token',
      message: 'Authentication required. Please provide a valid token.' 
    });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { 
      id: payload.sub, 
      role: payload.role 
    };
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        error: 'Token expired',
        message: 'Your session has expired. Please login again.' 
      });
    }
    return res.status(401).json({ 
      error: 'Invalid token',
      message: 'Invalid or malformed token. Please login again.' 
    });
  }
}


