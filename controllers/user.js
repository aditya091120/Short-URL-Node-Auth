
const User = require("../models/user");
const { setUser } = require("../service/auth");

async function handleUserSignup(req, res) {
    const { name, email, password } = req.body;

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).send("Email already registered");
        }

        await User.create({
            name,
            email,
            password,
        });

        return res.redirect("/");

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).send("Email already registered");
        }

        console.log(error);
        return res.status(500).send("Internal Server Error");
    }
}

async function handleUserLogin(req, res) {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
        return res.render("login", {
            error: "Invalid Username or Password",
        });
    }

    // Generate JWT token
    const token = setUser(user);

    // Store token in cookie
    res.cookie("uid", token);

    return res.redirect("/");
}

module.exports = {
    handleUserSignup,
    handleUserLogin,
};
