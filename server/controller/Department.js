import DepartmentModel from "../model/Department.js";
import fs from "fs";

export const CreateDepartment = async (req, res) => {
  try {
    const depData = await DepartmentModel.create({
      name: req.body.name,
      image: req?.file?.filename,
      university: req.body.universityId,
    });
    if (depData)
      res.status(201).send({
        message: "Department Created",
      });
    else
      res.status(400).send({
        message: "Unable to create Department",
      });
  } catch (error) {
    console.log("Fail to submit data");
  }
};
export const UpdateDepartment = async (req, res) => {
  try {
    if (req.file) {
      const oldUniv = await DepartmentModel.findById(req.body.id);
      if (oldUniv && oldUniv.image) {
        const oldImagePath = `uploadsDep/${oldUniv.image}`;

        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
    }
    const updateData = { name: req.body.name };
    if (req.file) {
      updateData.image = req.file.filename;
      university: req.body.universityId;
    }
    const depData = await DepartmentModel.findByIdAndUpdate(
      { _id: req.body.id },
      updateData,
    );
    if (depData)
      res.status(200).send({
        message: "Department Updated",
      });
    else
      res.status(400).send({
        message: "Unable to Update Department",
      });
  } catch (error) {
    console.log("Fail to submit datassss");
  }
};
export const DeleteDepartment = async (req, res) => {
  try {
    const univData = await DepartmentModel.findById(req.body.id);
    if (univData) {
      if (univData.image) {
        const imagePath = `uploadsDep/${univData.image}`;
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      }
      await DepartmentModel.deleteOne({ _id: req.body.id });
      res.status(201).send({ message: "Department Deleted !!" });
    } else {
      res.status(400).send({ message: "Unable To Delete Department" });
    }
  } catch (error) {
    console.log("Fail To Submit Data", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};
export const GetDepartmentsByUniversity = async (req, res) => {
  try {
    const depData = await DepartmentModel.find({
      university: req.query.universityId,
    }).populate("university");
    res.status(200).send({ depData });
  } catch (error) {
    console.log("Fail to submit data");
  }
};
