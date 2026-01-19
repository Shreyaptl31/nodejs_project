const { Schema, model } = require("mongoose");

const commonSchema = ({
    type: String
})
const Image = new Schema({

    username:{ ...commonSchema },

    imagename: {...commonSchema },

    singleImage: {...commonSchema},

    multiImages: { ...commonSchema, type: [], }

}, { timestamps: true })

const Profile = model('Profile', Image)
module.exports = Profile 