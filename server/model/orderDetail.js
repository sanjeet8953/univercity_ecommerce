import mongoose from "mongoose";

const OrderDetailSchema = mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "orderheader",
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "product",
      required: true,
    },
    qty: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    total: {
      type: Number,
      required: true, // qty × price
    },
  },
  { timestamps: true },
);

const OrderDetailModel = mongoose.model("orderdetail", OrderDetailSchema);
export default OrderDetailModel;
