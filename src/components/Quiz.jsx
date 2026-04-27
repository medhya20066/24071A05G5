import { useState } from "react";

const QUESTIONS = [
  { id: 1, question: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], answer: 2 },
  { id: 2, question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 },
  { id: 3, question: "What is 12 × 12?", options: ["124", "144", "132", "148"], answer: 1 },
  { id: 4, question: "Which element has the chemical symbol 'O'?", options: ["Gold", "Osmium", "Oxygen", "Oganesson"], answer: 2 },
  { id: 5, question: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "Jane Austen", "Mark Twain", "William Shakespeare"], answer: 3 },
  { id: 6, question: "What is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], answer: 3 },
  { id: 7, question: "Which country invented the World Wide Web?", options: ["USA", "UK", "Japan", "Germany"], answer: 1 },
  { id: 8, question: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: 1 },
  { id: 9, question: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: 2 },
  { id: 10, question: "Which is the fastest land animal?", options: ["Lion", "Horse", "Cheetah", "Leopard"], answer: 2 },
];

const LETTERS = ["A", "B", "C", "D"];

export default function Quiz({ onFinish }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  const q = QUESTIONS[current];
  const progress = (current / QUESTIONS.length) * 100;

  const handleSelect = (idx) => {
    if (revealed) return;
    setSelected(idx);
  };

  const handleReveal = () => {
    if (selected === null) return;
    const isCorrect = selected === q.answer;
    setRevealed(true);
    const newScore = isCorrect ? score + 1 : score;
    if (isCorrect) setScore(newScore);
    const newAnswers = [
      ...answers,
      { question: q.question, selected, correct: q.answer, isCorrect, options: q.options },
    ];
    setAnswers(newAnswers);

    if (current + 1 >= QUESTIONS.length) {
      setTimeout(() => onFinish(newScore, newAnswers), 900);
    }
  };

  const handleNext = () => {
    setCurrent((c) => c + 1);
    setSelected(null);
    setRevealed(false);
  };

  return (
    <div className="card quiz-card">
      <div className="quiz-meta">
        <span className="quiz-progress-label">Question {current + 1} of {QUESTIONS.length}</span>
        <span className="quiz-score-badge">🌸 Score: {score}</span>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
      </div>

      <p className="question-number">Question {current + 1}</p>
      <h2 className="question-text">{q.question}</h2>

      <div className="options-grid">
        {q.options.map((opt, idx) => {
          let cls = "option-btn";
          if (revealed) {
            if (idx === q.answer) cls += " correct";
            else if (idx === selected) cls += " incorrect";
          } else if (idx === selected) {
            cls += " selected";
          }
          return (
            <button key={idx} className={cls} onClick={() => handleSelect(idx)} disabled={revealed}>
              <span className="option-letter">{LETTERS[idx]}</span>
              {opt}
            </button>
          );
        })}
      </div>

      {revealed && (
        <div className={`feedback-box ${selected === q.answer ? "correct" : "incorrect"}`}>
          {selected === q.answer ? "✅ Correct! Well done!" : `❌ Wrong! Correct answer: ${q.options[q.answer]}`}
        </div>
      )}

      <div className="quiz-actions">
        {!revealed ? (
          <button className="btn-primary" style={{ maxWidth: 200 }} onClick={handleReveal} disabled={selected === null}>
            Submit Answer
          </button>
        ) : (
          current + 1 < QUESTIONS.length && (
            <button className="btn-primary" style={{ maxWidth: 200 }} onClick={handleNext}>
              Next Question →
            </button>
          )
        )}
      </div>
    </div>
  );
}