const API_URL = "http://localhost:5000/api/feedback";

/**
 * Get all feedback
 */
export const getFeedback = async () => {
  const response = await fetch(API_URL);
  return response.json();
};

/**
 * Submit new feedback
 */
export const submitFeedback = async (data) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
};
/**
 * Delete feedback
 */
export const deleteFeedback = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
};

