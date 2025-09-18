const mongoose = require('mongoose');

const userSignupSchema = mongoose.Schema({
    username : { type : String, required : true },
    email : { type : String, required : true },
    password : { type : String, required : true },
    gender : { type : String, required : true },
    age : { type : Number, required : true }
});

const signUps = mongoose.model("userSignup", userSignupSchema);

module.exports = signUps;