require('dotenv').config();
const express = require("express");

const app = express();
const port = 4000;

app.get("/", (req, res) => {
  res.send("Hello Express 🚀");
});

app.get("/users", (req, res) => {
  res.send("Users list page");
});

app.get("/students", (req, res) => {
  res.json(["Shubham", "Amit", "Rahul"]);
});

app.get("/user/:name", (req, res) => {
  res.send(`Hello ${req.params.name}`);
});

app.listen(process.env.Port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
