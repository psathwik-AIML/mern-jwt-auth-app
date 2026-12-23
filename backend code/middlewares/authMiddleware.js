const jwt = require("jsonwebtoken");
const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ message: "Access denied. No token provided." });
    }
    const decode = jwt.verify(token, process.env.SECURITY_KEY);
    req.userEmail = decode.email;
    next();
  } catch (error) {
    return res.status(403).json({ errMessage: error.message });
  }
};

module.exports = verifyToken;
