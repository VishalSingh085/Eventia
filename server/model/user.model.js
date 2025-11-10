import mongoose, { Schema } from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password:{
    type:String,
    required:true,
  },
  role:{
    type:String,
    enum:['guest','user','organizer','admin'],
    default:'guest',
    required:true
  },
  isActive: { type: Boolean, default: true },
createAt:{type:Date, default:Date.now},

});

export const User = mongoose.model("User", userSchema);

