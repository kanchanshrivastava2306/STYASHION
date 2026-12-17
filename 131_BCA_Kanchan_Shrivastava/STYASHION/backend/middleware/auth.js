const User = require("../models/User");

// Beginner-friendly demo authentication: the frontend sends the logged-in
// user's MongoDB ID in the x-user-id header. This avoids JWT and JWT_SECRET.
// It is suitable only for a classroom demonstration, not a production store.
async function protect(req, res, next) {
  try {
    const userId = req.headers["x-user-id"];
    if (!userId) {
      return res.status(401).json({ message: "Please log in to continue." });
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(401).json({ message: "Account not found. Please log in again." });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Please log in to continue." });
  }
}

function adminOnly(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Admin access is required." });
  }
  next();
}

module.exports = { protect, adminOnly };
