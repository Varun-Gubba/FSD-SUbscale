import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function InvoiceList() {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    api.get("/invoices").then(r => setInvoices(r.data));
  }, []);

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Invoices</h4>
        <Link to="/dashboard" className="btn btn-outline-secondary btn-sm">← Dashboard</Link>
      </div>
      <div className="card">
        <div className="card-body">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>Invoice ID</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Billing Period</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(inv => (
                <tr key={inv._id}>
                  <td className="text-muted small">{inv._id.slice(-8).toUpperCase()}</td>
                  <td className="text-capitalize">{inv.plan}</td>
                  <td>₹{inv.amount.toLocaleString()}</td>
                  <td>
                    <span className={`badge bg-${inv.status === "paid" ? "success" : inv.status === "failed" ? "danger" : "warning"}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="small">
                    {inv.billingPeriodStart
                      ? `${new Date(inv.billingPeriodStart).toLocaleDateString()} – ${new Date(inv.billingPeriodEnd).toLocaleDateString()}`
                      : "—"}
                  </td>
                  <td>{new Date(inv.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {invoices.length === 0 && (
                <tr><td colSpan={6} className="text-center text-muted py-4">No invoices yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}