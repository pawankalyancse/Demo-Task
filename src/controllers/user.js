const userModel = require("../models/user");
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
    try {
        const newUser = await userModel.create(req.body);
        return res.send(newUser);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).send({ message: "Username already taken" });
        }
        return res.status(500).send({ message: error.message });
    }
};

const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;
        const existingUser = await userModel.findOne({ username });
        if (!existingUser) {
            return res.status(400).send({ message: "Username does not exists. Please register first" });
        }
        if (existingUser.password !== password) {
            return res.status(400).send({ message: "Incorrect Password" });
        }
        const payload = { id: existingUser._id, role: existingUser.role };
        const token = jwt.sign(payload, process.env.JWT_SECRET);
        return res.send({ token });
    } catch (error) {
        return res.status(500).send({ message: error.message });
    }
};

const fetchUsers = async (_, res) => {
    try {
        const users = await userModel.find({}, { password: 0 });
        return res.send(users);
    } catch (error) {
        return res.status(500).send({ message: error.message });
    }
};

module.exports = {
    registerUser,
    loginUser,
    fetchUsers,
};
