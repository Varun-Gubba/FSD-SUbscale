import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const PLANS = [
  { key: "free",       label: "Free",       price: "₹0/mo",    features: ["1 user", "Basic dashboard", "100 API calls/day"] },
  { key: "pro",        label: "Pro",        price: "₹999/mo",  features: ["5 users", "Full analytics", "10,000 API calls/day", "Dunning management"] },
  { key: "enterprise", label: "Enterprise", price: "₹4999/mo", features: ["Unlimited users", "Custom billing", "Unlimited API calls", "Priority support"] },
];

export default function BillingPortal() {
  const [current, setCurrent] = useState("free");
  const [loading, setLoading] = useState("");
  const [msg,     setMsg]     = useState("");

  useEffect(() => {
    api.get("/subscriptions/me").then(r => setCurrent(r.data.plan));
  }, []);

  async function upgrade(plan) {
    setLoading(plan);
    setMsg("");
    try {
      await api.post("/subscriptions/upgrade", { plan });
      setCurrent(plan);
      setMsg(`Successfully switched to ${plan} plan!`);
    } catch (err) {
      setMsg(err.response?.data?.message || "Error upgrading plan");
    }
    setLoading("");
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Billing Portal</h4>
        <Link to="/dashboard" className="btn btn-outline-secondary btn-sm">← Dashboard</Link>
      </div>

      {msg && <div className="alert alert-success">{msg}</div>}

      <div className="row g-4">
        {PLANS.map(plan => (
          <div className="col-md-4" key={plan.key}>
            <div className={`card h-100 ${current === plan.key ? "border-primary border-2" : ""}`}>
              <div className="card-body d-flex flex-column">
                {current === plan.key && (
                  <span className="badge bg-primary mb-2 align-self-start">Current Plan</span>
                )}
                <h5 className="card-title">{plan.label}</h5>
                <h3 className="fw-bold text-primary mb-3">{plan.price}</h3>
                <ul className="list-unstyled flex-grow-1">
                  {plan.features.map(f => (
                    <li key={f} className="mb-1">✓ {f}</li>
                  ))}
                </ul>
                <button
                  className={`btn mt-3 w-100 ${current === plan.key ? "btn-outline-secondary disabled" : "btn-primary"}`}
                  onClick={() => upgrade(plan.key)}
                  disabled={current === plan.key || loading === plan.key}
                >
                  {loading === plan.key ? "Switching..." : current === plan.key ? "Active" : `Switch to ${plan.label}`}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}