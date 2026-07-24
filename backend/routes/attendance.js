const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");

// Step 2: POST API - create a new attendance record
router.post("/", async (req, res) => {
  try {
    const { studentName, date, status } = req.body;
    if (!studentName || !date || !status) {
      return res.status(400).json({ error: "studentName, date and status are all required" });
    }
    const record = await Attendance.create({ studentName, date, status });
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Step 3: GET API - fetch all attendance records (newest first)
router.get("/", async (req, res) => {
  try {
    const records = await Attendance.find().sort({ date: -1, createdAt: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Step 4: PUT API - update an existing record by id
router.put("/:id", async (req, res) => {
  try {
    const { studentName, date, status } = req.body;
    const updated = await Attendance.findByIdAndUpdate(
      req.params.id,
      { studentName, date, status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: "Record not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Step 5: DELETE API - remove a record by id
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Attendance.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Record not found" });
    res.json({ message: "Record deleted", id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
