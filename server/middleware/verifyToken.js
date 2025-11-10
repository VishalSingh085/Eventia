import jwt from "jsonwebtoken";

export const verifyToken = async (req, res, next) => {
  try {
    const token =
      req.cookies?.token ||
      req.header("Authorization")?.replace("Bearer ", "").trim();

    if (!token) {
      return res.status(401).json({
        message: "Access denied. Please log in again!",
        success: false,
      });
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    // Attach decoded info (like { id, role }) to request
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({
      message: "Invalid or expired token",
      success: false,
    });
  }
};

export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied. You don't have permission.",
        success: false,
      });
    }
    next();
  };
};