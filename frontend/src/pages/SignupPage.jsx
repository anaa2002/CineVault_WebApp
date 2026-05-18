import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [userForm, setUserForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setUserForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      await signup(userForm);
      navigate("/");
    } catch (error) {
      setError(error.response?.data?.message || "Signup failed.");
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1 className="auth-logo">CineVault</h1>
        <h2 className="auth-title">Create account</h2>
        <p className="auth-subtitle">
          Build your own little vault of films and stories.
        </p>

        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            className="auth-input"
            name="username"
            type="text"
            placeholder="Username"
            value={userForm.username}
            onChange={handleChange}
          />

          <input
            className="auth-input"
            name="email"
            type="email"
            placeholder="Email"
            value={userForm.email}
            onChange={handleChange}
          />

          <input
            className="auth-input"
            name="password"
            type="password"
            placeholder="Password"
            value={userForm.password}
            onChange={handleChange}
          />

          <input
            className="auth-input"
            name="confirmPassword"
            type="password"
            placeholder="Confirm password"
            value={userForm.confirmPassword}
            onChange={handleChange}
          />

          <button className="auth-button" type="submit">
            Sign Up
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </main>
  );
}

export default SignupPage;
