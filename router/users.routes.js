const express = require('express');
const { signUp } = require('../controller/user.controller');

const user = express.Router();

user.post("/signUp", signUp);

module.exports = user