import mongoose from "mongoose";

const ProjectSchema=new mongoose.Schema({
    client:{type:mongoose.Schema.Types.ObjectId,ref:"clients",required:true},
    name:{type:String,required:true,trim:true},
    description:{type:String,trim:true},
    budget:{type:Number,default:0},
    startDate:{type:Date},
    deadline:{type:Date},
    status:{type:String,enum:["planning","in-progress","completed","cancelled"],default:"planning"}
},{timestamps:true});

const ProjectModel=mongoose.model("projects",ProjectSchema);

export default ProjectModel;