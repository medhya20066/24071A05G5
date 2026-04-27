import { useState } from "react";
import Login from "./components/Login";
import Quiz from "./components/Quiz";
import Results from "./components/Results";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleLogin = (username) => {
    setUser(username);
    setPage("quiz");
  };

  const handleFinish = (finalScore, userAnswers) => {
    setScore(finalScore);
    setAnswers(userAnswers);
    setPage("results");
  };

  const handleRestart = () => {
    setScore(0);
    setAnswers([]);
    setPage("quiz");
  };

  const handleLogout = () => {
    setUser(null);
    setScore(0);
    setAnswers([]);
    setPage("login");
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="header-brand">
          <span className="header-title">QuizBee</span>
        </div>
        {user && (
          <div className="header-user">
            <span className="header-username">Hi, {user}!</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        )}
      </header>

      <main className="app-main">
        {page === "login" && <Login onLogin={handleLogin} />}
        {page === "quiz" && <Quiz onFinish={handleFinish} />}
        {page === "results" && (
          <Results
            score={score}
            answers={answers}
            user={user}
            onRestart={handleRestart}
            onLogout={handleLogout}
          />
        )}
      </main>

      <footer className="app-footer">
        <span>&#169; 24071A05G5</span>
      </footer>
    </div>
  );
}