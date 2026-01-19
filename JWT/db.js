const mongoose = require("mongoose");
mongoose
  .connect("mongodb://localhost:27017/jwt")
  .then(() => console.log("Connect to Mongodb"))
  .catch((err) => console.log("err"));

module.exports = mongoose;
