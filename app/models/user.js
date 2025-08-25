import mongoose from "mongoose";

const userschema = new mongoose.Schema({
    title : {type: String, required: true},
    description: {type: String, required: true},
})

const user = mongoose.models.user || mongoose.model('user', userschema)
export default user