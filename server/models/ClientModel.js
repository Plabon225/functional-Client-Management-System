import mongoose from "mongoose";

const ClientSchema=new mongoose.Schema({
    name:{type:String,required:true,trim:true},
    email:{type:String,required:true,trim:true},
    phone:{type:String,required:true,trim:true},
    company:{type:String,trim:true},
    address:{type:String,trim:true},
    status:{type:String,enum:["lead","active","inactive","completed"],default:"lead"},
    notes:{type:String,trim:true}
},{timestamps:true});

const ClientModel=mongoose.model("clients",ClientSchema);

export default ClientModel;