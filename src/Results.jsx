import { useLocation, useNavigate } from "react-router-dom";

function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, questions, selectedAnswers } = location.state || {};

  if (!score && score !== 0) {
    navigate("/");
    return null;
  }

  return (
    <div className="quiz-container">
      <h2>Your Score: {score} / {questions.length}</h2>

      <ul>
        {questions.map((q, index) => (
          <li key={index} style={{ marginBottom: "15px" }}>
            <strong>{q.question}</strong>
            <br />
            Your answer: <span className={selectedAnswers[index] === q.answer ? "correct" : "incorrect"}>{selectedAnswers[index]}</span>
            <br />
            Correct answer: {q.answer}
          </li>
        ))}
      </ul>

      <button onClick={() => navigate("/")}>Try Again</button>
    </div>
  );
}

export default Results;
