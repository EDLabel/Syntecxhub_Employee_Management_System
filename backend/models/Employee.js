const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters long']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        match: [/^\+?[\d\s-]{10,}$/, 'Please enter a valid phone number']
    },
    role: {
        type: String,
        required: [true, 'Role is required'],
        enum: [
            'Developer', 'Manager', 'Designer', 'HR Specialist',
            'Sales Executive', 'Accountant', 'Other']
    },
    department: {
        type: String,
        required: [true, 'Department is required'],
        enum: ['IT', 'HR', 'Sales', 'Marketing', 'Finance', 'Operations']
    },
    salary: {
        type: Number,
        required: [true, 'Salary is required'],
        min: [0, 'Salary cannot be negative']
    },
    hireDate: {
        type: Date,
        required: [true, 'Hire date is required'],
        default: Date.now
    },
    isActive: {
        type: Boolean,
        default: true
    },
    address: {
        street: String,
        city: String,
        province: String,
        postalCode: String,
        country: {
            type: String,
            default: 'South Africa'
        }
    }
}, {
    timestamps: true
});

// Index for better query performance
employeeSchema.index({ email: 1 }, { unique: true });
employeeSchema.index({ department: 1, role: 1 });

module.exports = mongoose.model('Employee', employeeSchema);