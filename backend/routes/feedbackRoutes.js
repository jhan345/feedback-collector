const express = require("express");
const router = express.Router();

let feedbackData = [];

/**
 * Get all feedback
 */
router.get("/", (req, res) => {
  res.json(feedbackData);
});

/**
 * Add new feedback
 */
router.post("/", (req, res) => {
  const { name, email, message } = req.body;

  const newFeedback = {
    id: Date.now(),
    name,
    email,
    message,
    date: new Date(),
  };

  feedbackData.push(newFeedback);
  res.status(201).json(newFeedback);
});
/**
 * Delete feedback by id
 */
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  feedbackData = feedbackData.filter((item) => item.id !== id);
  res.json({ message: "Feedback deleted" });
});

module.exports = router;
