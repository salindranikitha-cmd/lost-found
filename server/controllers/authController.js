const { readData, writeData } = require("../utils/fileHelper");
const { v4: uuidv4 } = require("uuid");

// REGISTER
const registerUser = (req, res) => {
    try {
        const { name, email, password } = req.body;

        // validations
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // read existing users
        const users = readData("users.json");

        // check existing email
        const existingUser = users.find(
            (user) => user.email === email
        );

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        // create new user
        const newUser = {
            id: uuidv4(),
            name,
            email,
            password
        };

        // save user
        users.push(newUser);
        writeData("users.json", users);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: newUser
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// LOGIN
const loginUser = (req, res) => {
    try {
        const { email, password } = req.body;

        const users = readData("users.json");

        const user = users.find(
            (u) => u.email === email && u.password === password
        );

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        res.status(200).json({
            success: true,
            message: "Login successful",
            user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};