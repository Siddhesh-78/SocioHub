import mongoose from "mongoose";

const userschema = new mongoose.Schema({
    name: {type: String, required: true},
    email : {type: String, required: true},
    message : {type: String, required: true},
})

export default mongoose.models.admin || mongoose.model('admin', userschema)