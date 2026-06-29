import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },

    lastName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    profilePic: {
      type: String,
      default: null,
    },

    role: {
      type: String,
      enum: ["admin", "user", "employee", "university"],
      default: "user",
    },

    isLocked: {
      type: Boolean,
      default: false,
    },

    // OTP Login
    otp: {
      type: String,
      default: null,
    },

    otpExpire: {
      type: Date,
      default: null,
    },

    otpUsed: {
      type: Boolean,
      default: true,
    },
    isEmailVerified: {
      type: Boolean,
      defualt: false,
    },
  },
  {
    timestamps: true,
  },
);

const UserModel = mongoose.model("user", UserSchema);

export default UserModel;
