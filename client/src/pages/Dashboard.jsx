import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import api from "../api/axios";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function Dashboard() {
  const [sub,  setSub]  = useState(null);
  const [mrr,  setMrr]  = useState([]);
  const [invoices, setInvoices] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    api.get("/subscriptions/me").then(r => setSub(r.data));
    api.get("/invoices/mrr").then(r => {
      setMrr(r.data.map(d => ({ month: MONTHS[d._id.month - 1], mrr: d.mrr })));
    });
    api.get("/invoices").then(r => setInvoices(r.data.slice(0, 5)));
  }, []);

  function logout() {
    localStorage.clear();
    navigate("/login");
  }

  const totalRevenue = invoices.filter(i => i.status === "paid").reduce((s, i) => s + i.amount, 0);
  const failed = invoices.filter(i => i.status === "failed").length;

  return (
    <div className="container-fluid">
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand fw-bold">SubScale</span>
        <div className="d-flex gap-3">
          <Link to="/billing"  className="btn btn-outline-light btn-sm">Billing</Link>
          <Link to="/invoices" className="btn btn-outline-light btn-sm">Invoices</Link>
          <button onClick={logout} className="btn btn-danger btn-sm">Logout</button>
        </div>
      </nav>

      <div className="container py-4">
        <h5 className="mb-4">Welcome back, {user.name} 👋</h5>

        {/* Metric Cards */}
        <div className="row g-3 mb-4">
          {[
            { label: "Current Plan",     value: sub?.plan?.toUpperCase() || "—",     color: "primary" },
            { label: "Status",           value: sub?.status || "—",                  color: sub?.status === "active" ? "success" : "warning" },
            { label: "Total Revenue",    value: `₹${totalRevenue.toLocaleString()}`, color: "info" },
            { label: "Failed Payments",  value: failed,                              color: failed > 0 ? "danger" : "secondary" },
          ].map(c => (
            <div className="col-6 col-md-3" key={c.label}>
              <div className={`card border-${c.color} h-100`}>
                <div className="card-body">
                  <p className="text-muted small mb-1">{c.label}</p>
                  <h4 className={`text-${c.color} fw-bold mb-0`}>{c.value}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MRR Chart */}
        <div className="card mb-4">
          <div className="card-body">
            <h6 className="card-title">Monthly Recurring Revenue (MRR)</h6>
            {mrr.length === 0
              ? <p className="text-muted">No revenue data yet. Upgrade a plan to see MRR.</p>
              : (
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={mrr}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={v => `₹${v}`} />
                    <Tooltip formatter={v => `₹${v}`} />
                    <Line type="monotone" dataKey="mrr" stroke="#0d6efd" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              )
            }
          </div>
        </div>

        {/* Recent Invoices */}
        <div className="card">
          <div className="card-body">
            <h6 className="card-title">Recent Invoices</h6>
            <table className="table table-hover">
              <thead><tr><th>Plan</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {invoices.map(inv => (
                  <tr key={inv._id}>
                    <td className="text-capitalize">{inv.plan}</td>
                    <td>₹{inv.amount}</td>
                    <td>
                      <span className={`badge bg-${inv.status === "paid" ? "success" : inv.status === "failed" ? "danger" : "warning"}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td>{new Date(inv.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
                {invoices.length === 0 && <tr><td colSpan={4} className="text-muted text-center">No invoices yet</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}