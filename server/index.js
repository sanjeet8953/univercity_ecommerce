import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { authMiddleware } from "./auth.js";
import multer from "multer";
import {
  CreateDepartment,
  DeleteDepartment,
  GetDepartmentsByUniversity,
  UpdateDepartment,
} from "./controller/Department.js";
import {
  CreateUniversity,
  DeleteUniversity,
  GetUniversities,
  UpdateUniversity,
} from "./controller/University.js";
import {
  CreateProduct,
  DeleteProduct,
  GetProductByDepartment,
  GetProductDetails,
  UpdateProduct,
  UpdateProductQty,
} from "./controller/product.js";
import {
  Login,
  Register,
  GetAllUsers,
  ToggleUserStatus,
  SendOtpLogin,
  VerifyOtpLogin,
  VerifyEmail,
} from "./controller/User.js";
import {
  AddToCart,
  GetCart,
  RemoveFromCart,
  GetCartCount,
  CreateOrderFromCart,
  UpdateCartQuantity,
} from "./controller/cart.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    optionsSuccessStatus: 200,
  }),
);

const storageUniv = multer.diskStorage({
  destination: "uploadsUnv/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});
const uploadUniv = multer({
  storage: storageUniv,
});
app.post(
  "/university",
  authMiddleware,
  uploadUniv.single("image"),
  CreateUniversity,
);
app.put(
  "/university",
  authMiddleware,
  uploadUniv.single("image"),
  UpdateUniversity,
);
app.delete("/university", authMiddleware, DeleteUniversity);
app.get("/university", authMiddleware, GetUniversities);

//department
const storageDep = multer.diskStorage({
  destination: "uploadsDep/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});
const uploadDep = multer({
  storage: storageDep,
});
app.post(
  "/department",
  authMiddleware,
  uploadDep.single("image"),
  CreateDepartment,
);

app.put(
  "/department",
  authMiddleware,
  uploadDep.single("image"),
  UpdateDepartment,
);

app.delete("/department", authMiddleware, DeleteDepartment);

app.get("/department", authMiddleware, GetDepartmentsByUniversity);

//product
const storagePrd = multer.diskStorage({
  destination: "uploadsPrd/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});
const uploadsPrd = multer({
  storage: storagePrd,
});

app.post("/product", authMiddleware, uploadsPrd.array("images"), CreateProduct);
app.put("/product", authMiddleware, uploadsPrd.array("images"), UpdateProduct);
app.delete("/product", authMiddleware, authMiddleware, DeleteProduct);
app.get("/product", authMiddleware, GetProductByDepartment);
app.get("/productDetail", authMiddleware, GetProductDetails);
app.put("/updateProductQty", authMiddleware, UpdateProductQty);

//User Module
const storageUser = multer.diskStorage({
  destination: "uploadsUser/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});
const uploadUser = multer({ storage: storageUser });
app.post("/register", uploadUser.single("profilePic"), Register);
app.post("/login", Login);
app.get("/users", authMiddleware, GetAllUsers);
app.get("/verify-email/:token", VerifyEmail);
app.put("/users/:id", authMiddleware, ToggleUserStatus);
// app.post("/send-otp-login", SendOtpLogin);
// app.post("/verify-otp-login", VerifyOtpLogin);

app.post("/cart", authMiddleware, AddToCart);
app.get("/cart", authMiddleware, GetCart);
app.delete("/cart", authMiddleware, RemoveFromCart);
app.get("/cart/count", authMiddleware, GetCartCount);
app.post("/cart/checkout", authMiddleware, CreateOrderFromCart);
app.put("/cart/UpdateCartQuantity", authMiddleware, UpdateCartQuantity);

app.use(express.static("uploadsUnv"));
app.use(express.static("uploadsDep"));
app.use(express.static("uploadsPrd"));
app.use(express.static("uploadsUser"));

mongoose
  .connect(process.env.DB_URL)
  .then((d) => {
    console.log("database connected");
    app.listen(process.env.PORT, () => {
      console.log("Server running at port :" + process.env.PORT);
    });
  })
  .catch(() => {
    console.log("database connection error");
  });
