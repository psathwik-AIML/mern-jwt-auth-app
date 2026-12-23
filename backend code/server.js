const express = require("express");
const cors = require("cors");
require("dotenv").config();
const router = require("./routes/allRoutes");
const app = express();
// middlewares
app.use(express.json());
app.use(cors());
const PORT = process.env.PORT || 5000;
// routes
app.use("/api", router);
app.listen(PORT, () => console.log("server is listening on port :", PORT));
