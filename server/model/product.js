import mongoose from "mongoose";
import DepartmentModel from "./Department.js";
const ProductSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    prices: {
      type: Number,
      required: true,
    },
    qty: {
      type: Number,
      required: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
    images: {
      type: [String],
      required: true,
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Department",
    },
  },
  { timestamps: true },
);
const ProductModel = mongoose.model("product", ProductSchema);
export default ProductModel;
