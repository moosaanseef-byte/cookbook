const express = require("express");
const WebsiteFeedback = require("../models/WebsiteFeedback");

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, category, message } = req.body;

  if (
    typeof name !== "string" ||
    name.trim().length === 0 ||
    name.trim().length > 80 ||
    (email !== undefined &&
      email !== "" &&
      (typeof email !== "string" ||
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))) ||
    !["General", "Suggestion", "Bug report"].includes(category) ||
    typeof message !== "string" ||
    message.trim().length < 10 ||
    message.trim().length > 2000
  ) {
    return res.status(400).json({
      message: "Please provide a name, valid email, feedback category, and a message between 10 and 2000 characters."
    });
  }

  try {
    await WebsiteFeedback.create({
      name: name.trim(),
      email: email?.trim() || undefined,
      category,
      message: message.trim()
    });

    res.status(201).json({
      message: "Thank you for your feedback."
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to submit feedback"
    });
  }
});

module.exports = router;
