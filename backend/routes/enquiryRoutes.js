/* global require, module */

const express = require("express");
const { pool } = require("../config/db");

const router = express.Router();

router.post("/", async (req, res) => {
  const {
    course,
    studyMode,
    name,
    email,
    phone,
  } = req.body;

  if (!course || !studyMode || !name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: "All enquiry details are required",
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address",
    });
  }

  if (!/^\d{10}$/.test(phone)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid 10-digit phone number",
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO enquiries
        (course, study_mode, name, email, phone)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [course, studyMode, name.trim(), email.trim(), phone.trim()]
    );

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
      enquiry: result.rows[0],
    });
  } catch (error) {
    console.error("Enquiry submission failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to submit enquiry",
    });
  }
});

module.exports = router;