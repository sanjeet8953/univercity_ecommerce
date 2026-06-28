import UniversityModel from "../model/university.js";
import fs from "fs";

export const CreateUniversity = async (req, res) => {
  try {
    const univData = await UniversityModel.create({
      name: req.body.name,
      image: req?.file?.filename,
    });
    if (univData) res.status(201).send({ message: "University Created" });
    else res.status(400).send({ message: "Unable to create University" });
  } catch (error) {
    console.log("fail to submit data");
  }
};
export const UpdateUniversity = async (req, res) => {
  try {
    if (req.file) {
      const oldUniv = await UniversityModel.findById(req.body.id);
      if (oldUniv && oldUniv.image) {
        const oldImagePath = `uploadsUnv/${oldUniv.image}`;

        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
    }
    const updateData = { name: req.body.name };
    if (req.file) {
      updateData.image = req.file.filename;
    }
    const univData = await UniversityModel.findByIdAndUpdate(
      { _id: req.body.id },
      updateData,
    );

    if (univData) res.status(201).send({ message: "University Updated !!" });
    else res.status(400).send({ message: "Unable To Update University" });
  } catch (error) {
    console.log("Fail To Submit Data", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};

export const DeleteUniversity = async (req, res) => {
  try {
    const univData = await UniversityModel.findById(req.body.id);
    if (univData) {
      if (univData.image) {
        const imagePath = `uploadsUnv/${univData.image}`;
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      }
      await UniversityModel.deleteOne({ _id: req.body.id });
      res.status(201).send({ message: "University Deleted !!" });
    } else {
      res.status(400).send({ message: "Unable To Delete University" });
    }
  } catch (error) {
    console.log("Fail To Submit Data", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};
export const GetUniversities = async (req, res) => {
  try {
    const univData = await UniversityModel.find();
    res.status(200).send({ univData });
  } catch (error) {
    console.log("fail to submit data");
  }
};
