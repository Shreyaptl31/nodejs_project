const bcrypt = require("bcrypt");
const Auth = require("../Model/userauthSchema");

exports.registerData = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const auth = await Auth.create({
      username,
      email,
      password: hashedPassword,
    });

    if (auth) {
      res.json({
        success: true,
        message: "record has been inserted",
      });
    } else {
      res.json({
        success: false,
        message: "something wrong",
      });
    }
  } catch (error) {
    console.log(error, "error");
  }
};

exports.login = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const auth = await Auth.findOne({ email });
    //password
    const isMatch = await bcrypt.compare(password, auth.password);
    if (!isMatch) {
      return res.status(400).send("Invalid password");
    }
    //cookie
    res.cookie("auth", username, {
      httpOnly: true,
      maxAge: 500000000,
    });

    if (auth) {
      res.json({
        success: true,
        message: "record has been login",
      });
    } else {
      res.json({
        success: false,
        message: "something wrong",
      });
    }
  } catch (error) {
    console.log(error, "error");
  }
};

// get data
exports.getUser = async (req, res) => {
  const username = req.cookies.auth;

  if (!username) {
    return res.status(401).json({ message: "Unauthorized! Please sign in." });
  }

  res.status(200).json({
    success: true,
    message: `Welcome back, ${username}!`,
  });
};

// signout
exports.cleargetUser = async (req, res) => {
  // Clear the cookie
  res.clearCookie("auth");
  res.status(200).json({ message: "Logged out successfully!" });
};
