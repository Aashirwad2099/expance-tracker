const mongoose= require("mongoose")

const MonthSchema= new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true

    },
    month: {
        type: String,  
        required: true
    }

},{ timestamps: true })

module.exports=mongoose.model("Month",MonthSchema)