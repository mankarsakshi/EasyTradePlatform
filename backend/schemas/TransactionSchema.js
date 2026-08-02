const mongoose = require("mongoose");


const TransactionSchema = new mongoose.Schema({

    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    type:{
        type:String,
        enum:["ADD","WITHDRAW"],
        required:true
    },

    amount:{
        type:Number,
        required:true
    },

    balanceAfterTransaction:{
        type:Number,
        required:true
    },

    description:{
        type:String,
        default:""
    }

},{
    timestamps:true
});


module.exports = TransactionSchema;