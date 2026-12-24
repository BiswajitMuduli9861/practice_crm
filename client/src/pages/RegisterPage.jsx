import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import AuthLayout from "../components/AuthLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const RegisterPage = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { saveLogin } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/register", form);
      saveLogin(response.data);
      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="GET STARTED"
      title="Create your account"
      description="A few details and you’ll be ready to get started."
      footer={<>Already have an account? <Link to="/login">Sign in <span aria-hidden="true">↗</span></Link></>}
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="form-error" role="alert">{error}</div>}
        <label htmlFor="name">Full name</label>
        <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
        <label htmlFor="email">Work email</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={handleChange} required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="new-password" minLength="8" placeholder="At least 8 characters" value={form.password} onChange={handleChange} required />
        <p className="field-hint">Use at least 8 characters for your password.</p>
        <button className="primary-button" type="submit" disabled={loading}>{loading ? "Creating account…" : "Create account"}<span aria-hidden="true">→</span></button>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;
