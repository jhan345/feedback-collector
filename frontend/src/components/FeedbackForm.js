import { useState } from "react";
import { submitFeedback } from "../services/FeedbackService";

function FeedbackForm({ onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitFeedback(formData);
    setFormData({ name: "", email: "", message: "" });
    onSubmitSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Feedback Form</h2>

      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <br />

      <input
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <br />

      <textarea
        name="message"
        placeholder="Message"
        value={formData.message}
        onChange={handleChange}
        required
      />

      <br />

      <button type="submit">Submit</button>
    </form>
  );
}

export default FeedbackForm;
