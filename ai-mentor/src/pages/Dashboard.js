import { useState } from "react";
import axios from "axios";

function Dashboard() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleAsk = async () => {
    try {
      const res = await axios.post("http://localhost:5000/ask", { question });
      setAnswer(res.data.answer);
    } catch (error) {
      setAnswer("⚠️ Error connecting to AI backend.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Ask your AI Mentor</h2>
      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Type your doubt here..."
        className="w-full border p-3 rounded-lg mb-3"
      />
      <button
        onClick={handleAsk}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Ask Mentor
      </button>
      {answer && (
        <div className="mt-4 p-4 bg-gray-100 rounded-lg">
          <strong>Mentor:</strong> {answer}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
