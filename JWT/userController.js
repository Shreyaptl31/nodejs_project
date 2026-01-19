const { generateToken } = require("./jwt");
const User = require("./userSchema");

exports.userRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userCreate = await User.create({ name, email, password });
    // token
    const token = generateToken(userCreate);
    res.status(201).json({ message: "user created", token });
  } catch (error) {
    console.log(error, "Error in userRegister try block");
  }
};

exports.getAllUser = async (req, res) => {
  try {
    const allUsers = await User.find();
    res.status(200).json({
      users: allUsers,
    });
  } catch (error) {
    console.log(error);
  }
};
