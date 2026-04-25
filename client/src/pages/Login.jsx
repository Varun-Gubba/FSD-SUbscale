import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const [form, setForm]     = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverErr, setServerErr] = useState("");
  const navigate = useNavigate();

  function validate() {
    const e = {};
    if (!form.email)                          e.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email  = "Enter a valid email";
    if (!form.password)                        e.password = "Password is required";
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) return setErrors(e2);
    try {
      const { data } = await api.post("/auth/login", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setServerErr(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: 420 }}>
        <h4 className="mb-4 fw-bold">Sign in to SubScale</h4>
        {serverErr && <div className="alert alert-danger">{serverErr}</div>}
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
            <div className="invalid-feedback">{errors.email}</div>
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
            />
            <div className="invalid-feedback">{errors.password}</div>
          </div>
          <button className="btn btn-primary w-100">Login</button>
        </form>
        <p className="mt-3 text-center">No account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}