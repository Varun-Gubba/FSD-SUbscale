import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

export default function Register() {
  const [form, setForm]     = useState({ name: "", email: "", companyName: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function validate() {
    const e = {};
    if (!form.name)                              e.name     = "Name is required";
    if (!form.email)                             e.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))   e.email   = "Invalid email";
    if (!form.password)                          e.password = "Password is required";
    else if (form.password.length < 8)           e.password = "Min 8 characters";
    if (form.confirm !== form.password)          e.confirm  = "Passwords do not match";
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) return setErrors(e2);
    try {
      const { data } = await api.post("/auth/register", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setErrors({ server: err.response?.data?.message || "Registration failed" });
    }
  }

  const field = (key, label, type = "text") => (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input
        type={type}
        className={`form-control ${errors[key] ? "is-invalid" : ""}`}
        value={form[key]}
        onChange={e => setForm({ ...form, [key]: e.target.value })}
      />
      <div className="invalid-feedback">{errors[key]}</div>
    </div>
  );

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: 460 }}>
        <h4 className="mb-4 fw-bold">Create your SubScale account</h4>
        {errors.server && <div className="alert alert-danger">{errors.server}</div>}
        <form onSubmit={handleSubmit} noValidate>
          {field("name",        "Full Name")}
          {field("email",       "Email", "email")}
          {field("companyName", "Company Name")}
          {field("password",    "Password", "password")}
          {field("confirm",     "Confirm Password", "password")}
          <button className="btn btn-primary w-100">Create Account</button>
        </form>
        <p className="mt-3 text-center">Have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}