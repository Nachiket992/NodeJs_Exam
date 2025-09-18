const express = require('express');
const path = require('path');
require('dotenv').config();

const db = require('./config/db.config');

const port = process.env.PORT || 4500;
const app = express();

app.set('view engine', 'ejs');
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended : true }));
app.use("/", express.static("./assets"));


app.use(require('./router/page.routes'));
app.use(require('./router/users.routes'));

app.listen(port, (err) => {
    if(err) {
        console.log(err);
        return false;
    }
    console.log("Server is running on port :-", port);
})


// Folder Structure

// NODE - EXAM /
//               assets /
//                        componentsCSS /
//                                        navbar.css
//                                        sidebar.css
//                        icons / 
//                   