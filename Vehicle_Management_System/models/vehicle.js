const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({

    vehicleName:{
        type:String,
        required:true
    },

    company:{
        type:String,
        required:true
    },

    model:{
        type:String,
        required:true
    },

    price:{
        type:Number,
        required:true
    },

    color:{
        type:String,
        required:true
    },

    features:{
        type:String
    }

},{
    timestamps:true
});

module.exports = mongoose.model(
    "Vehicle",
    vehicleSchema
);