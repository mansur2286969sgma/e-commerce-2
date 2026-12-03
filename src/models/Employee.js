const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    role: {
      type: String,
      required: true,
      enum: ['Admin', 'Manager', 'Cashier', 'Support'],
      default: 'Cashier'
    },
    department: { type: String, default: 'Sales' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Employee', employeeSchema);
