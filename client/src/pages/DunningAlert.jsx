import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function DunningAlert() {
  const [status, setStatus]   = useState(null);
  const [simMsg, setSimMsg]   = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  function load() {
    api.get("/dunning/status").then(r => setStatus(r.data));
  }

  useEffect(() => { load(); }, []);

  async function simulateFail() {
    await api.post("/webhook/payment", { userId: user.id, status: "failed" });
    setSimMsg("Payment failure simulated. Dunning triggered.");
    load();
  }

  async function simulateRecover() {
    await api.post("/webhook/payment", { userId: user.id, status: "paid" });
    setSimMsg("Payment recovered. Subscription restored.");
    load();
  }

  const isFailing = ["past_due", "grace_period", "suspended"].includes(status?.subscriptionStatus);

  return (
    <div className="container py-5" style={{ maxWidth: 680 }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Dunning Management</h4>
        <Link to="/dashboard" className="btn btn-outline-secondary btn-sm">← Dashboard</Link>
      </div>

      {simMsg && <div className="alert alert-info">{simMsg}</div>}

      {/* Status banner */}
      {isFailing ? (
        <div className="alert alert-danger d-flex align-items-center gap-3">
          <span style={{ fontSize: 24 }}>⚠️</span>
          <div>
            <strong>Payment Failed</strong>
            <p className="mb-0 small">
              Your subscription is in <strong>{status?.subscriptionStatus}</strong> state.
              {status?.dunning?.nextRetryAt && (
                <> Next retry: {new Date(status.dunning.nextRetryAt).toLocaleString()}</>
              )}
            </p>
          </div>
        </div>
      ) : (
        <div className="alert alert-success">
          ✅ Subscription is <strong>{status?.subscriptionStatus || "active"}</strong>. No payment issues.
        </div>
      )}

      {/* Dunning log */}
      {status?.dunning && (
        <div className="card mb-4">
          <div className="card-body">
            <h6>Dunning Log</h6>
            <table className="table table-sm">
              <tbody>
                <tr><td className="text-muted">Attempt</td><td>{status.dunning.attempt}</td></tr>
                <tr><td className="text-muted">Status</td><td><span className="badge bg-warning text-dark">{status.dunning.status}</span></td></tr>
                <tr><td className="text-muted">Next Retry</td><td>{new Date(status.dunning.nextRetryAt).toLocaleString()}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Simulate buttons */}
      <div className="card">
        <div className="card-body">
          <h6>Simulate Payment Events (Demo)</h6>
          <p className="text-muted small">Use these to demo dunning workflow for your review.</p>
          <div className="d-flex gap-2">
            <button onClick={simulateFail}    className="btn btn-danger">Simulate Payment Failure</button>
            <button onClick={simulateRecover} className="btn btn-success">Simulate Payment Recovery</button>
          </div>
        </div>
      </div>
    </div>
  );
}