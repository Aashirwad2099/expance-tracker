const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true,
        trim:true
    },
    email:{
        type:true,
        require:true,
        unique:true
    },
    password:{
        type:String,
        require:true
    },
    profile:{
        type:String,
        default:""
    }
},{ timestamps: true })

module.exports = mongoose.model("User", userSchema);