import mongoose from "mongoose";
import UniversityModel from "./university.js";
const DepartmentSchema = mongoose.Schema(
    {
    name:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    university:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"university",
    },
},
{timestamps:true},
);
const DepartmentModel = mongoose.model("Department",DepartmentSchema);
export default DepartmentModel;