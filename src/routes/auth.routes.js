const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");   

//register API
router.post("/register", authController.userRegisterController)

//login API
router.post("/login", authController.userLoginController)

//logout API
router.post("/logout", authController.userLogoutController)

//Export Router
module.exports = router;