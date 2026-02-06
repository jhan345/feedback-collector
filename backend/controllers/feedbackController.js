const feedbackService = require("../services/feedbackService");

const getAllFeedback = (req, res) => {
  res.json(feedbackService.getFeedback());
};

const addFeedback = (req, res) => {
  const feedback = feedbackService.addFeedback(req.body);
  res.status(201).json(feedback);
};

const deleteFeedback = (req, res) => {
  feedbackService.deleteFeedback(req.params.id);
  res.json({ message: "Deleted" });
};

module.exports = {
  getAllFeedback,
  addFeedback,
  deleteFeedback
};
