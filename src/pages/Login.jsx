import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../auth";

export default function Login() {
  const [name, setName] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/movies";

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    login(name);
    navigate(from, { replace: true });
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
        <button type="submit">התחבר</button>
      </form>
    </div>
  );
}