const Profile = require("./schema");

exports.imageUpload = async (req, res) => {
  try {
    const { name, contact } = req.body;

    console.log(req.body, "this is req.body in controller");
    console.log(req.file, "this is req.file in controller");

    const profile = await Profile.create({
      name,
      contact,
      image: req.file?.path,
    });
    console.log("profile: ", profile);

    if (profile) {
      res.json({
        success: true,
        message: "Record has been inserted",
        data: profile,
      });
    } else {
      res.json({
        success: false,
        message: "Something went wrong",
      });
    }
  } catch (error) {
    console.log(error, "error in controller");
    res.status(500).json({ success: false, error: error.message });
  }
};
