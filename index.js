const express = require("express");
const app = express();
const cors = require("cors");
const mysql = require("mysql2");
const db = require("./db");// Environment configuration
const PORT = process.env.PORT || 5050;

// Start server
app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
});


// MiddlewareA
app.use(express.json());

// CORS configuration
app.use(cors({
    origin: "*"
}));
// Routes
const Users = require("./Controller/Users");
 // file name matches exactly!
app.use("/users", Users);



