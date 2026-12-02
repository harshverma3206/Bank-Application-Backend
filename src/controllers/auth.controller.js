const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const emailService = require("../services/email.service");
const tokenBlackListModel = require("../models/blackList.model");

//RegisterController
async function userRegisterController(req, res) {
    const { email, password, name } = req.body;
    //Check User Already exist or not
    const isExists = await userModel.findOne({
        email: email
    })

    if (isExists) {
        //use 422 status code for failed validation
        return res.status(422).json({
            message: "User already exist",
            status: "Failed"
        })
    }

    //Create New User
    const user = await userModel.create({
        email, password, name
    })

    //Create Token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })
    res.cookie("token", token);

    //use 201 status code for new resource creation.
    res.status(201).json({
        user: {
            _id: user._id,
            email: user.email,
            name: user.name
        },
        message: "User Created Successfully"
    })

    await emailService.sendRegisterEmail(user.email, user.name);
}

//LoginController
async function userLoginController(req, res) {
    const { email, password } = req.body;
    const user = await userModel.findOne({
        email
    }).select("+ password")

    if (!user) {
        return res.status(401).json({
            message: "Email or Password is INVALID"
        })
    }

    const isValidPassword = await user.comparePassword(password)

    if (!isValidPassword) {
        return res.status(401).json({
            message: "Email or Password is INVALID"
        })
    }

    //Create Token for login
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })
    res.cookie("token", token);
    res.status(200).json({
        message: "User Login Successfully"
    })
}

//Logout Controller
async function userLogoutController(req, res) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

    if (!token) {
        return res.status(200).json({
            message: "User logged out succesfully"
        })
    }

    res.cookie("token", "")

    await tokenBlackListModel.create({
        token: token
    }) 

    res.status(200).json({
        message: "User logges out succesfully"
    })
}

module.exports = {
    userRegisterController,
    userLoginController,
    userLogoutController
}