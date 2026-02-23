const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");

exports.loginAdmin = async (req, res) => {

    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
        return res.status(400).json({ message: "Admin not found" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
        return res.status(400).json({ message: "Invalid password" });
    }

    res.json({ message: "Login Successful" });
};
