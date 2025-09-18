const userModel = require('../models/singUp.model');
const bcrypt = require('bcrypt');

module.exports.signUp = async (req,res) => {

    try {

        req.body.password = bcrypt.hashSync(req.body.password, 14);

        await userModel.create(req.body);
    
        return res.json({message : "200 OK"});

    } catch (error) {

        console.log(error);
        return false;

    }

}