const express = require('express');
const { home } = require('../controller/page.controller')

const page = express.Router();

page.get("/home", home);

module.exports = page;