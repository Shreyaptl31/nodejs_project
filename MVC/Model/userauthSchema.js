const { Schema, model } = require("mongoose");

const schema = new Schema(
  {
    username: {
      type: String,
    },
    email: {
      type: String,
    },
    password: {
      type: String,
    },
  },
  { timestamps: true }
);

const Auth = model("Auth", schema);

module.exports = Auth;
