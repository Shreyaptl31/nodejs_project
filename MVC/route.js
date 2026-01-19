const express = require("express");
const {
  userCreate,
  getUsers,
  singleUser,
  updateUser,
  deleteUser,
} = require("./Controller/userController");
const router = express.Router();
const db = require("./db");
const upload = require("./Util/upload");
// const {imageUpload} = require('./Controller/imageController')
const {
  imageUpload,
  updateImage,
  getImages,
  getSingleImage,
  deleteImage,
} = require("./Controller/multiimgController");
const {
  registerData,
  login,
  getUser,
  cleargetUser,
} = require("./Controller/userauth");

// // userController
// router.post("/userCreate", userCreate);
// router.get("/getUsers", getUsers);
// router.get("/singleUser/:id", singleUser);
// router.put("/updateUser/:id", updateUser);
// router.delete("/deleteUser/:id", deleteUser);

const images = [
  { name: "singleImage", maxCount: 1 },
  { name: "multiImages", maxCount: 4 },
];

// multiimgController
// router.post("/uploadmultiImage", upload.fields(images), imageUpload);
// router.put("/updateImage/:id", upload.fields(images), updateImage);
// router.get("/getImages", getImages);
// router.get("/getsingleImage/:id", getSingleImage);
// router.delete("/deleteImage/:id", deleteImage);
// router.delete("deleteImage/:id", deletingData);

// single img upload route
// router.post('/uploadImage', upload.single('image'), imageUpload)

//user Authentication
router.post("/registerData", registerData);
router.post("/login", login);
router.get("/getUser", getUser);
router.get("/cleargetUser", cleargetUser);

module.exports = router;

//3rd page
