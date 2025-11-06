export const requireRole = (role) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ 
      error: 'Unauthorized',
      message: 'Authentication required.' 
    });
  }

  if (req.user.role !== role) {
    return res.status(403).json({ 
      error: 'Forbidden',
      message: `Access denied. ${role} role required.` 
    });
  }

  next();
};


