const User = require("../models/appModel");
const bcrypt = require("bcrypt");
const signupController = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    console.log("data :", req.body);
    if (!username || !email || !password) {
      return res.status(400).json({ message: "fill the data properly" });
    }
    // store data in backend
    const hashedPassword = await bcrypt.hash(password, 10);
    User.create({
      username,
      password: hashedPassword,
      email,
    });
    res.status(201).json({ message: "signup - success" });
  } catch (error) {
    res.status(500).json({
      message: "error in signup controller",
      errMessage: error.message,
    });
  }
};

module.exports = signupController;
