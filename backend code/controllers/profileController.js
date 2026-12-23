const User = require("../models/appModel");
const profileController = async (req, res) => {
  try {
    const email = req.userEmail;
    // checking user existed or not
    const existingUser = await User.findOne({ email }).select("-password");
    if (!existingUser) {
      return res.status(404).json({ message: "user not found" });
    }
    console.log("use", existingUser);
    return res.json({ userData: existingUser });
  } catch (error) {
    return res.status(500).json({ errMessage: error.message });
  }
};

module.exports = profileController;
