const Profile = require("../Model/imgSchema");

exports.imageUpload = async (req, res) => {
  const { image, name, contact } = req.body;

  const imageFileName = req.file.filename;

  const imageCreating = await Profile.create({
    name,
    contact,
    image: imageFileName,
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
