const { default: mongoose } = require("mongoose");

const commonSchema = {
  type: String,
  required: true,
};

const userSchema = new mongoose.Schema({
  name: { ...commonSchema },
  email: {
    ...commonSchema,
  },
  password: { ...commonSchema },
});

const User = mongoose.model("User", userSchema);
module.exports = User;

//5th page
