const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/employee_management")
    .then(() => console.log("MongoDB connected successfully"))
    .catch(err => console.log(err));

app.use("/api/employees", employeeRoutes);

app.get("/", (req, res) => {
    res.send("Employee Management System API is running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});