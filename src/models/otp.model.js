const mongoose = require("mongoose");

const OtpSchema = new mongoose.Schema({
    email: {
        type: String,
        require: true,
        unique: true
    },
    otp: {
        type: String,
        require: true
    },
    expireAt: {
        type: Date,
        default: new Date(Date.now() + 5 * 60 * 1000)
    }
},{
    timestamps: true
});

OtpSchema.index({expireAt: 1},{expireAfterSeconds: 0});

module.exports = mongoose.model("Otp-Verification",OtpSchema);
