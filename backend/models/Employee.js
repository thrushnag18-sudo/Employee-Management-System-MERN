const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [2, "Name must be at least 2 characters"],
        maxlength: [100, "Name cannot exceed 100 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
    },
    department: {
        type: String,
        required: [true, "Department is required"],
        trim: true,
        enum: {
            values: ["Engineering", "HR", "Finance", "Marketing", "Sales", "Operations"],
            message: "{VALUE} is not a valid department"
        }
    },
    designation: {
        type: String,
        required: [true, "Designation is required"],
        trim: true,
        enum: {
            values: ["Intern", "Junior", "Senior", "Lead", "Manager", "Director"],
            message: "{VALUE} is not a valid designation"
        }
    },
    salary: {
        type: Number,
        required: [true, "Salary is required"],
        min: [1, "Salary must be greater than 0"],
        max: [1000000, "Salary cannot exceed 1000000"]
    },
    phone: {
        type: String,
        required: [true, "Phone is required"],
        trim: true,
        match: [/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number (E.164 format)"]
    }
}, { timestamps: true });

module.exports = mongoose.model("Employee", employeeSchema);