import { useState } from "react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!username.trim()) e.username = "Username is required.";
    if (username.trim().length < 3) e.username = "Username must be at least 3 characters.";
    if (!password.trim()) e.password = "Password is required.";
    if (password.trim().length < 4) e.password = "Password must be at least 4 characters.";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onLogin(username.trim());
  };

  return (
    <div className="card login-card">
      <h1 className="login-title">Welcome to QuizBee</h1>
      <p className="login-sub">Create your username and password to start the quiz!</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label" htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            className="form-input"
            placeholder="Enter any username"
            value={username}
            onChange={(e) => { setUsername(e.target.value); setErrors({}); }}
          />
          {errors.username && <p className="form-error">⚠ {errors.username}</p>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="form-input"
            placeholder="Enter any password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setErrors({}); }}
          />
          {errors.password && <p className="form-error">⚠ {errors.password}</p>}
        </div>

        <button className="btn-primary" type="submit">
          Start Quiz
        </button>
      </form>
    </div>
  );
}