const express = require("express");
const { userRegister, getAllUser } = require("./userController");
const { jwtAuthMiddleWare } = require("./jwt");
const router = express.Router();
require("./db");

router.post("/userRegister", userRegister);
router.get("/allUser", jwtAuthMiddleWare, getAllUser);
module.exports = router;
