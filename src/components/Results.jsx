const TOTAL = 10;

function getEmoji(score) {
  const pct = score / TOTAL;
  if (pct === 1) return "★";
  if (pct >= 0.8) return "A";
  if (pct >= 0.6) return "B";
  if (pct >= 0.4) return "C";
  return "D";
}

function getMessage(score) {
  const pct = score / TOTAL;
  if (pct === 1) return "Perfect score! You're a genius!";
  if (pct >= 0.8) return "Amazing work! Almost perfect!";
  if (pct >= 0.6) return "Great job! Keep it up!";
  if (pct >= 0.4) return "Good effort! Practice makes perfect!";
  return "Don't give up — try again!";
}

export default function Results({ score, answers, user, onRestart, onLogout }) {
  const pct = Math.round((score / TOTAL) * 100);
  const wrong = TOTAL - score;

  return (
    <div className="card results-card">
      <span className="results-badge">{getEmoji(score)}</span>
      <h2 className="results-title">{getMessage(score)}</h2>
      <p className="results-sub">Here's how you did, {user}!</p>

      <div className="score-circle-wrap">
        <div className="score-circle">
          <span className="score-big">{pct}%</span>
          <span className="score-label">{score} / {TOTAL} correct</span>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-box green">
          <div className="stat-val">✅ {score}</div>
          <div className="stat-key">Correct</div>
        </div>
        <div className="stat-box red">
          <div className="stat-val">❌ {wrong}</div>
          <div className="stat-key">Wrong</div>
        </div>
        <div className="stat-box pink">
          <div className="stat-val">📊 {pct}%</div>
          <div className="stat-key">Score</div>
        </div>
      </div>

      <p className="review-title">📝 Question Review</p>
      <ul className="review-list">
        {answers.map((a, i) => (
          <li key={i} className={`review-item ${a.isCorrect ? "correct" : "incorrect"}`}>
            <div className="review-q">
              {a.isCorrect ? "✅" : "❌"} Q{i + 1}: {a.question}
            </div>
            <div className="review-a">
              Your answer: <span style={{ color: a.isCorrect ? "#2d7a57" : "#b03030" }}>{a.options[a.selected]}</span>
              {!a.isCorrect && (
                <> &nbsp;→&nbsp; Correct: <span style={{ color: "#2d7a57" }}>{a.options[a.correct]}</span></>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="results-actions">
        <button className="btn-primary" style={{ maxWidth: 200 }} onClick={onRestart}>Try Again</button>
        <button className="btn-outline" onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}