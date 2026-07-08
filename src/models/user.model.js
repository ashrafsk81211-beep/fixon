const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name: {
        type: String,   
        require: true
    },
    email: {
        type: String,
        require: true,
        unique: true
    },
    role: {
        type: String,
        enum: ["USER","ADMIN"],
        default: "USER"
    },
    refreshToken: {
        type: String,
        require: true
    }
},{
    timestamps: true
});

module.exports = mongoose.model("user-registration",UserSchema);