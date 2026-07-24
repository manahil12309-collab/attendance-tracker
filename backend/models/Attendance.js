const mongoose = require("mongoose");

// Step 1: MongoDB Collection schema
// Fields: studentName, date, status
const attendanceSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: String, // stored as YYYY-MM-DD for simple sorting/filtering
      required: true,
    },
    status: {
      type: String,
      enum: ["Present", "Absent"],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Attendance", attendanceSchema);
