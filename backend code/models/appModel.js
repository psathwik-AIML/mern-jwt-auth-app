const mongoose = require("mongoose");

const url = process.env.MONGO_URL;
mongoose
  .connect(url)
  .then(() => console.log("db connected"))
  .catch((err) => console.log("db error :", err.message));
// schema
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
  },
});

// model
const User = mongoose.model("User", userSchema);

module.exports = User;
