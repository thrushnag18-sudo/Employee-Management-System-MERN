const express = require("express");
const Employee = require("../models/Employee");

const ALLOWED_FIELDS = [
    "name",
    "email",
    "department",
    "designation",
    "salary",
    "phone"
];

const router = express.Router();

// Add employee
router.post("/", async (req, res) => {
    try {
        const data = {};
        Object.keys(req.body).forEach(key => {
            if (ALLOWED_FIELDS.includes(key)) {
                data[key] = req.body[key];
            }
        });
        const employee = new Employee(data);
        await employee.save();
        res.status(201).json(employee);
    } catch (error) {
        if (error.name === "ValidationError") {
            const msgList = Object.values(error.errors).map(e => e.message).filter(Boolean);
            return res.status(400).json({ message: "Validation failed", errors: msgList });
        }
        if (error.code === 11000) {
            return res.status(409).json({ message: "Email already exists" });
        }
        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid employee ID" });
        }
        res.status(500).json({ message: "Server error" });
    }
});

// View all employees
router.get("/", async (req, res) => {
    try {
        const employees = await Employee.find({});
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// Update employee
router.put("/:id", async (req, res) => {
    try {
        const data = {};
        Object.keys(req.body).forEach(key => {
            if (ALLOWED_FIELDS.includes(key)) {
                data[key] = req.body[key];
            }
        });
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            { $set: data },
            { new: true, runValidators: true }
        );
        if (!employee) {
            return res.status(404).json({ message: "Employee not found" });
        }
        res.json(employee);
    } catch (error) {
        if (error.name === "ValidationError") {
            const msgList = Object.values(error.errors).map(e => e.message).filter(Boolean);
            return res.status(400).json({ message: "Validation failed", errors: msgList });
        }
        if (error.code === 11000) {
            return res.status(409).json({ message: "Email already exists" });
        }
        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid employee ID" });
        }
        res.status(500).json({ message: "Server error" });
    }
});

// Delete employee
router.delete("/:id", async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: "Employee not found" });
        }
        res.json({ message: "Employee deleted successfully" });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid employee ID" });
        }
        if (error.code === 11000) {
            return res.status(409).json({ message: "Email already exists" });
        }
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;