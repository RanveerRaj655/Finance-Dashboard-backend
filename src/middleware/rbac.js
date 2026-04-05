/**
 * Role-Based Access Control (RBAC) Middleware
 * 
 * Role permissions:
 * VIEWER  -> can only GET records and dashboard summaries
 * ANALYST -> can GET records, GET summaries, no write access
 * ADMIN   -> full access: GET, POST, PUT, DELETE
 */

export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    // Ensure that authenticate middleware ran first and attached user to req
    if (!req.user || !req.user.role) {
      return res.status(401).json({ message: 'User is not authenticated properly.' });
    }

    // Check if the user's role is inside the allowedRoles array
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `Forbidden: Access denied for your role (${req.user.role}).` 
      });
    }

    next();
  };
};
