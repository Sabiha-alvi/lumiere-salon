
const express = require("express");
const router = express.Router();
const db = require("../database");

// Prepared statement: safely insert contact messages
const insertMessage = db.prepare(`
  INSERT INTO contact_messages (name, email, phone, message)
  VALUES (@name, @email, @phone, @message)
`);

router.post("/", (req, res) => {
  const { name, email, phone = "", message } = req.body || {};

  // Validate required fields
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof phone !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Please enter your name, email and message."
    });
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  const cleanPhone = phone.trim();
  const cleanMessage = message.trim();

  // Limit input sizes
  if (
    cleanName.length > 100 ||
    cleanEmail.length > 254 ||
    cleanPhone.length > 30 ||
    cleanMessage.length > 3000
  ) {
    return res.status(400).json({
      success: false,
      message: "One or more fields are too long."
    });
  }

  // Basic email validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address."
    });
  }

  try {
    const result = insertMessage.run({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      message: cleanMessage
    });

    return res.status(201).json({
      success: true,
      message: "Your message has been saved successfully.",
      id: result.lastInsertRowid
    });
  } catch (error) {
    // Keep customer data and internal errors out of logs
    console.error("Contact message database save failed.");

    return res.status(500).json({
      success: false,
      message: "We could not save your message. Please try again."
    });
  }
});

module.exports = router;
