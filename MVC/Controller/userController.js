const User = require("../Model/userSchema");

//post user
exports.userCreate = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const user = await User.create({ name, email, password })
        if (User) {
            res.status(201).json({
                message: "user created  successfully",
                user
            })
        }
    } catch (error) {   
        res.status(500).send(error)
    }
}
//get user
exports.getUsers = async (req, res) => {
    const user = await User.find();
    res.status(200).json({
        message: "user get successfully",
        user
    })
}

//single user
exports.singleUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findById(id);
        if (User) {
            res.status(200).json({
                message: "single user get successfully",
                user
            })
        }
    } catch (error) {
        res.status(500).send(error)
    }
}

//update user
exports.updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, email, password } = req.body;
    try {
        const user = await User.findByIdAndUpdate(id,{ name, email, password });
        if (User) {
            res.status(200).json({
                message: "user update successfully",
                user
            })
        }
    } catch (error) {
        res.status(500).send(error)
    }
}

//delete user
exports.deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findByIdAndDelete(id);
        if (User) {
            res.status(200).json({
                message: "user delete successfully",
                user
            })
        }
    } catch (error) {
        res.status(500).send(error)
    }
}
//4th page 