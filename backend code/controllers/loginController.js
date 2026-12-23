const User = require("../models/appModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);
    if (!email || !password) {
      return res.status(400).json({ message: "fill the data properly" });
    }
    // checking user existed or not
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(404).json({ message: "user not found" });
    }
    // checking password is correct or not
    const verifyPassword = await bcrypt.compare(
      password,
      existingUser.password,
    );
    if (!verifyPassword) {
      return res.status(400).json({ message: "password is wrong" });
    }
    // jwt token
    const signature = process.env.SECURITY_KEY;
    const token = jwt.sign({ email: existingUser.email }, signature);
    return res.json({ message: "login - success", token });
  } catch (error) {
    res.status(500).json({
      message: "error in login controller",
      errMessage: error.message,
    });
  }
};

module.exports = loginController;
