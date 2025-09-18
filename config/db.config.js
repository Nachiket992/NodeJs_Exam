const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/Users");

const db = mongoose.connection;

db.once('once', (err)=>{
    if(err){
        console.log(err);
        return false;
    }
    console.log("DataBase connected successfully...!");
});

module.exports = db;