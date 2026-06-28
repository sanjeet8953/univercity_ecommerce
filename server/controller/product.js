import ProductModel from "../model/product.js";
import DepartmentModel from "../model/Department.js";
import fs from "fs";

export const CreateProduct = async (req, res) => {
  try {
    let images = req?.files?.map((item) => {
      return item.filename;
    });
    const prdData = await ProductModel.create({
      name: req.body.name,
      description: req.body.description,
      qty: req.body.qty,
      prices: req.body.prices,
      images: images,
      department: req.body.departmentId,
    });
    if (prdData) res.status(201).send({ message: "Product Created !!!" });
    else res.status(400).send({ message: "Unable to Create Product !!!" });
  } catch (error) {
    console.error("Error details:", error);
    res.status(500).send({ message: "Server Error", error: error.message });
  }
};

// export const UpdateProduct = async (req, res) => {
//   try {
//     const oldImages = req.body.oldImages ? JSON.parse(req.body.oldImages) : [];
//     const newImages = req.files ? req.files.map((item) => item.filename) : [];
//     const finalImages = [...oldImages, ...newImages];
//     const prdData = await ProductModel.findByIdAndUpdate(
//       req.body.id,
//       {
//         name: req.body.name,
//         description: req.body.description,
//         qty: req.body.qty,
//         prices: req.body.prices,
//         images: finalImages,
//         department: req.body.departmentId,
//       },
//       { new: true },
//     );

//     if (prdData) {
//       res.status(200).send({ message: "Product Updated !!!" });
//     } else {
//       res.status(400).send({ message: "Unable to Update Product !!!" });
//     }
//   } catch (error) {
//     res.status(500).send({ message: "Server Error", error: error.message });
//   }
// };
// export const DeleteProduct = async (req, res) => {
//   try {
//     const prdData = await ProductModel.deleteOne({
//       _id: req.body.id,
//     });
//     if (prdData) res.status(200).send({ message: "product Deleted !!!" });
//     else res.status(400).send({ message: "Unable to Delete data !!!" });
//   } catch (error) {
//     console.log("fail to submit data !!!");
//   }
// };
export const UpdateProduct = async (req, res) => {
  try {
    const product = await ProductModel.findById(req.body.id);

    if (!product) {
      return res.status(404).send({ message: "Product not found" });
    }
    const oldImages = req.body.oldImages ? JSON.parse(req.body.oldImages) : [];
    const newImages = req.files ? req.files.map((file) => file.filename) : [];
    const deletedImages = product.images.filter(
      (img) => !oldImages.includes(img),
    );
    deletedImages.forEach((img) => {
      const imagePath = `uploadsPrd/${img}`;

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    });
    const finalImages = [...oldImages, ...newImages];

    const prdData = await ProductModel.findByIdAndUpdate(
      req.body.id,
      {
        name: req.body.name,
        description: req.body.description,
        qty: req.body.qty,
        prices: req.body.prices,
        images: finalImages,
        department: req.body.departmentId,
      },
      { new: true },
    );

    res.status(200).send({
      message: "Product Updated Successfully",
      prdData,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      message: "Server Error",
      error: error.message,
    });
  }
};
export const DeleteProduct = async (req, res) => {
  try {
    const productInDb = await ProductModel.findById(req.body.id);

    if (!productInDb) {
      return res.status(404).send({ message: "Product not found" });
    }

    productInDb.images.forEach((img) => {
      const imagePath = `uploadsPrd/${img}`;

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    });

    await ProductModel.deleteOne({ _id: req.body.id });

    res.status(200).send({ message: "Product and all images deleted !!!" });
  } catch (error) {
    res.status(500).send({ message: "Server Error", error: error.message });
  }
};
export const GetProductDetails = async (req, res) => {
  try {
    const prdData = await ProductModel.findOne({ _id: req.query.id }).populate({
      path: "department",
      populate: [{ path: "university" }],
    });
    res.status(200).send({ prdData });
  } catch (error) {
    console.log(error.message);
  }
};

export const GetProductByDepartment = async (req, res) => {
  try {
    const prdData = await ProductModel.find({
      department: req.query.id,
    }).populate({
      path: "department",
      populate: [{ path: "university" }],
    });
    res.status(200).send({ prdData });
  } catch (error) {
    console.log(error.message);
  }
};

export const UpdateProductQty = async (req, res) => {
  try {
    let productInDb = await ProductModel.findOne({ _id: req.body.id });
    let active = true;
    if (productInDb.qty - req.body.qty <= 0) active = false;
    let prdData = await ProductModel.findByIdAndUpdate(
      { _id: req.body.id },
      {
        qty: productInDb.qty - req.body.qty,
        active: active,
      },
    );
    if (prdData) res.status(200).send({ message: "product Qty Updated !!!" });
    else res.status(404).send({ message: "Unable To Update product qty !!!" });
  } catch (error) {
    console.log("Fail to submit data !!!");
  }
};
