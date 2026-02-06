const { v4: uuidv4 } = require("uuid");

let feedbackList = [];

const getFeedback = () => feedbackList;

const addFeedback = (data) => {
  const feedback = {
    id: uuidv4(),
    name: data.name,
    email: data.email,
    message: data.message,
    date: new Date().toISOString().split("T")[0]
  };
  feedbackList.push(feedback);
  return feedback;
};

const deleteFeedback = (id) => {
  feedbackList = feedbackList.filter(f => f.id !== id);
};

module.exports = {
  getFeedback,
  addFeedback,
  deleteFeedback
};
