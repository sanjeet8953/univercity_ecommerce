import UserModel from "../model/user.js";
import jwt from "jsonwebtoken";
import {generateToken} from '../services/tokenService.js'
import bcrypt from "bcrypt";
import nodemailer from "nodemailer";
import {sendEmail} from "../utility.js"

// REGISTER
export const Register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;
    const userInDb = await UserModel.findOne({ email });

    if (userInDb) {
      return res.status(400).json({ message: "Email is already in use!" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await UserModel.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      role: role || "admin",
      profilePic: req.file ? req.file.filename : null,
    });

   
    const token = generateToken(newUser);
const verifyLink = `http://localhost:3000/verify-email/${token}`;

console.log("token ", token)
    await sendEmail(
  newUser.email,
  "Verify Your Email",
  `
    <h2>Verify Your Email</h2>

    <a href="${verifyLink}">
      Click here to verify your email
    </a>
  `
);


    return res.status(201).json({
      message: "User Created Successfully!",
      user: {
        id: newUser._id,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.error("Registration Error:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// NORMAL PASSWORD LOGIN
export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userInDb = await UserModel.findOne({ email });

    if (!userInDb) {
      return res.status(404).send({ message: "User not found!" });
    }

    const isMatch = await bcrypt.compare(password, userInDb.password);

    if (!isMatch) {
      return res.status(401).send({ message: "Invalid email or password!" });
    }

    if (userInDb.isLocked) {
      return res.status(403).send({
        message: "Your account is locked by admin",
      });
    }


    const token = generateToken(userInDb);
    // const token = jwt.sign(
    //   { id: userInDb._id, role: userInDb.role },
    //   process.env.SECRET_KEY,
    //   { expiresIn: "1h" },
    // );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 3600000,
    });

    return res.status(200).send({
      message: "Login successful",
      user: {
        id: userInDb._id,
        role: userInDb.role,
        firstName: userInDb.firstName,
        lastName: userInDb.lastName,
        profilePic: userInDb.profilePic,
      },
      token,
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).send({ message: "Internal server error" });
  }
};

export const SendOtpLogin = async (req, res) => {
  try {
    const { email } = req.body;

    const userInDb = await UserModel.findOne({ email });

    if (!userInDb) {
      return res.status(404).send({ message: "User not found!" });
    }

    if (userInDb.isLocked) {
      return res.status(403).send({
        message: "Your account is locked by admin",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    userInDb.otp = otp;
    userInDb.otpExpire = Date.now() + 5 * 60 * 1000;
    userInDb.otpUsed = false;

    await userInDb.save();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your One Time Login Password",
      html: `
        <h2>Your One Time Password is: ${otp}</h2>
        <p>This OTP is valid for only 5 minutes.</p>
        <p>Do not share this OTP with anyone.</p>
      `,
    });

    return res.status(200).send({
      message: "OTP sent successfully to your email",
    });
  } catch (error) {
    console.error("Send OTP Error:", error);
    return res.status(500).send({ message: "Unable to send OTP" });
  }
};

export const VerifyOtpLogin = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const userInDb = await UserModel.findOne({ email });

    if (!userInDb) {
      return res.status(404).send({ message: "User not found!" });
    }

    if (userInDb.isLocked) {
      return res.status(403).send({
        message: "Your account is locked by admin",
      });
    }

    if (userInDb.otpUsed) {
      return res.status(400).send({ message: "OTP already used" });
    }

    if (!userInDb.otp || userInDb.otp !== otp) {
      return res.status(400).send({ message: "Invalid OTP" });
    }

    if (userInDb.otpExpire < Date.now()) {
      return res.status(400).send({ message: "OTP expired" });
    }

    userInDb.otp = null;
    userInDb.otpExpire = null;
    userInDb.otpUsed = true;

    await userInDb.save();


    
    const token = generateToken(userInDb);
    // const token = jwt.sign(
    //   { id: userInDb._id, role: userInDb.role },
    //   process.env.SECRET_KEY,
    //   { expiresIn: "1h" },
    // );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 3600000,
    });

    return res.status(200).send({
      message: "Login successful",
      user: {
        id: userInDb._id,
        role: userInDb.role,
        firstName: userInDb.firstName,
        lastName: userInDb.lastName,
        profilePic: userInDb.profilePic,
      },
      token,
    });
  } catch (error) {
    console.error("Verify OTP Error:", error);
    return res.status(500).send({ message: "OTP verification failed" });
  }
};

// GET ALL USERS
export const GetAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find()
      .select("-password -otp -otpExpire")
      .sort({ createdAt: -1 });

    return res.status(200).send({
      users,
    });
  } catch (error) {
    console.error("Get Users Error:", error);
    return res.status(500).send({
      message: "Unable to get users",
    });
  }
};

// LOCK / UNLOCK USER
export const ToggleUserStatus = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id);

    if (!user) {
      return res.status(404).send({
        message: "User not found",
      });
    }

    user.isLocked = !user.isLocked;
    await user.save();

    return res.status(200).send({
      message: user.isLocked
        ? "User Locked Successfully"
        : "User Unlocked Successfully",
      user,
    });
  } catch (error) {
    console.error("Toggle User Error:", error);
    return res.status(500).send({
      message: "Something went wrong",
    });
  }
};


export const VerifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    const user = await UserModel.findById(decoded.id);

    if (!user) {
      return res.status(404).send({
        message: "User not found",
      });
    }

    if (user.isEmailVerified) {
      return res.status(200).send({
        message: "Email already verified",
      });
    }

    user.isEmailVerified = true;

    await user.save();

    return res.status(200).send({
      message: "Email verified successfully",
    });

  } catch (error) {
    return res.status(400).send({
      message: "Invalid or expired verification link",
    });
  }
};
