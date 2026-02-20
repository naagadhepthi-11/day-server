const express = require("express");
const moment = require("moment");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello Server is Running 🚀");
});

app.get("/time", (req, res) => {
    const formattedTime = moment().format("MMMM Do YYYY, h:mm:ss a");
    res.send(`<h1>Current Date & Time</h1><p>${formattedTime}</p>`);
});

app.get("/api", (req, res) => {
    res.json({
        name: "Naaga Dhepthi",
        project: "Node Server Assignment",
        time: moment().format()
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});