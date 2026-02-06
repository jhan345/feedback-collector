import { useEffect, useState } from "react";
import { getFeedback, deleteFeedback } from "../services/FeedbackService";

function FeedbackList({ refresh }) {
  const [feedback, setFeedback] = useState([]);
  const [search, setSearch] = useState("");


  useEffect(() => {
    getFeedback().then((data) => {
      setFeedback(data);
    });
  }, [refresh]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this feedback?"
    );

    if (confirmDelete) {
      await deleteFeedback(id);
      const updatedFeedback = await getFeedback();
      setFeedback(updatedFeedback);
    }
  };

  return (
    <div>
      <h2>Feedback List</h2>
      <input
        type="text"
        placeholder="Search feedback..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {feedback.length === 0 ? (
        <p>No feedback yet</p>
      ) : (
        <ul>
          {feedback
            .filter((item) =>
              item.message.toLowerCase().includes(search.toLowerCase())
            )
            .map((item) => (
            <li key={item.id}>
              <strong>{item.name}</strong> ({item.email})
              <br />
              {item.message}
              <br />
              <button onClick={() => handleDelete(item.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FeedbackList;
