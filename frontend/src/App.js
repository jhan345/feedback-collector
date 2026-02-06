import { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <h1>Feedback Collector</h1>

      <FeedbackForm onSubmitSuccess={() => setRefresh(!refresh)} />
      <FeedbackList refresh={refresh} />
    </div>
  );
}

export default App;
