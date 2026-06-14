const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to SpendWise!");
});

app.get("/about", (req, res) => {
    res.send("SpendWise Expense Tracker");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
