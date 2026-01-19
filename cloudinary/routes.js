const express = require("express");
const { imageUpload } = require("./controller"); // this must be a function
const router = express.Router();
const { storage } = require("./storage");
const multer = require("multer");
const upload = multer({ storage });
require("./db");

router.post("/imageUploading", upload.single("image"), imageUpload);

module.exports = router;
