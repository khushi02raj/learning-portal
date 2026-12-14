const jwt = require("jsonwebtoken");
const env = require("../../config/env");

const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ success: false, message: "Missing access token" });
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    req.auth = decoded;
    return next();
  } catch (_error) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

const requireRoles = (...roles) => (req, res, next) => {
  if (!req.auth || !roles.includes(req.auth.role)) {
    return res.status(403).json({ success: false, message: "Insufficient permissions" });
  }

  return next();
};

module.exports = { requireAuth, requireRoles };
