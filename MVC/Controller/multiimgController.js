const Profile = require("../Model/multiimgSchema");
const fs = require("fs");
const path = require("path");

exports.imageUpload = async (req, res) => {
  const { username, imagename, singleImage, multiImages } = req.body;

  const singleImg = req.files.singleImage[0].filename;
  const multiImg = [];
  req.files.multiImages.forEach((image) => {
    multiImg.push(image.filename);
  });

  const imageCreating = await Profile.create({
    username,
    imagename,
    singleImage: singleImg,
    multiImages: multiImg,
  });

  if (imageCreating) {
    res.json({
      success: true,
      message: "record has been inserted",
    });
  } else {
    res.json({
      success: false,
      message: "something wrong",
    });
  }
};

exports.updateImage = async (req, res) => {
  try {
    const { id } = req.params; // profile id from route
    const { username, imagename } = req.body;

    // Find existing profile
    const profile = await Profile.findById(id);
    if (!profile) {
      return res
        .status(404)
        .json({ success: false, message: "Profile not found" });
    }

    // Prepare update data
    const updateData = {};
    if (username) updateData.username = username;
    if (imagename) updateData.imagename = imagename;

    // Handle single image update
    if (req.files && req.files.singleImage) {
      // delete old single image
      if (profile.singleImage) {
        const oldPath = path.join(__dirname, "../uploads", profile.singleImage);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      updateData.singleImage = req.files.singleImage[0].filename;
    }

    // Handle multi images update (append or replace)
    if (req.files && req.files.multiImages) {
      // delete old multi images
      profile.multiImages.forEach((img) => {
        const oldPath = path.join(__dirname, "../uploads", img);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      });
      // save new multi images
      updateData.multiImages = req.files.multiImages.map((img) => img.filename);
    }

    // Update profile
    const updatedProfile = await Profile.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    res.json({
      success: true,
      message: "Record updated successfully",
      data: updatedProfile,
    });
  } catch (err) {
    console.error("Error in updateImage:", err);
    res
      .status(500)
      .json({ success: false, message: "Server error", error: err.message });
  }
};

// ================== GET ALL IMAGES ==================
exports.getImages = async (req, res) => {
  try {
    const getData = await Profile.find();
    console.log(getData, "this is getData");
  } catch (error) {
    console.log(error, "error of index");
  }
};

// ================== GET SINGLE IMAGE ==================
exports.getSingleImage = async (req, res) => {
  try {
    const { id } = req.params;
    const profile = await Profile.findById(id);
    if (!profile) {
      return res
        .status(404)
        .json({ success: false, message: "Profile not found" });
    }
    res.json({ success: true, data: profile });
  } catch (err) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: err.message });
  }
};

// // ================== DELETE IMAGE ==================
exports.deleteImage = async (req, res) => {
  try {
    const { id } = req.params;
    const profile = await Profile.findById(id);

    if (!profile) {
      return res
        .status(404)
        .json({ success: false, message: "Profile not found" });
    }

    // Delete single image file
    if (profile.singleImage) {
      const singlePath = path.join(
        __dirname,
        "../uploads",
        profile.singleImage
      );
      if (fs.existsSync(singlePath)) fs.unlinkSync(singlePath);
    }

    // Delete multiple images files
    profile.multiImages.forEach((img) => {
      const imgPath = path.join(__dirname, "../uploads", img);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    });

    // Delete record from DB
    await Profile.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Profile and images deleted successfully",
    });
  } catch (err) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: err.message });
  }
};
