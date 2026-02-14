import { useState } from "react";
import { useNavigate } from "react-router-dom";

const questions = [
  { question: "What is the capital of India?", options: ["Berlin", "Delhi", "Paris", "Rome"], answer: "Delhi" },
  { question: "Which language runs in a web browser?", options: ["Java", "C", "Python", "JavaScript"], answer: "JavaScript" },
  { question: "Which HTML tag is used to define an unordered list?", options: ["<ul>", "<ol>", "<li>", "<list>"], answer: "<ul>" },
  { question: "Which CSS property controls text size?", options: ["text-style", "font-size", "text-size", "font-style"], answer: "font-size" },
  { question: "Inside which HTML element do we put JavaScript?", options: ["<javascript>", "<js>", "<script>", "<code>"], answer: "<script>" },
  { question: "What does CSS stand for?", options: ["Central Style Sheets","Cascading Style Sheets","Cascading Simple Sheets","Cars SUVs Sailboats"], answer: "Cascading Style Sheets" },
  { question: "What does HTML stand for?", options: ["Hyper Trainer Marking Language","Hyper Text Markup Language","Hyper Text Marketing Language","Hyper Tool Multi Language"], answer: "Hyper Text Markup Language" },
  { question: "Which company developed React?", options: ["Google", "Facebook", "Microsoft", "Twitter"], answer: "Facebook" },
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const navigate = useNavigate();

  const handleOptionChange = (option) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: option });
  };

  const handleSubmit = () => {
    let score = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.answer) score++;
    });
    navigate("/results", { state: { score, selectedAnswers, questions } });
  };

  return (
    <div className="quiz-container">
      <h2>Quiz App</h2>
      <p>
        Question {currentQuestion + 1} of {questions.length}
      </p>
      <p>{questions[currentQuestion].question}</p>

      {questions[currentQuestion].options.map((option, index) => (
        <div key={index}>
          <label>
            <input
              type="radio"
              name="option"
              value={option}
              checked={selectedAnswers[currentQuestion] === option}
              onChange={() => handleOptionChange(option)}
            />
            {option}
          </label>
        </div>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button disabled={currentQuestion === 0} onClick={() => setCurrentQuestion(currentQuestion - 1)}>Previous</button>
        {currentQuestion < questions.length - 1 ? (
          <button onClick={() => setCurrentQuestion(currentQuestion + 1)}>Next</button>
        ) : (
          <button onClick={handleSubmit}>Submit</button>
        )}
      </div>
    </div>
  );
}

export default Quiz;
