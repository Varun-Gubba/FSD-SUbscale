import { Link } from "react-router-dom";

const PLANS = [
  { name: "Free",       price: "₹0",    color: "secondary", features: ["1 user", "Basic dashboard", "100 API calls/day"] },
  { name: "Pro",        price: "₹999",  color: "primary",   features: ["5 users", "Full analytics", "10K API calls/day", "Dunning management"], popular: true },
  { name: "Enterprise", price: "₹4999", color: "dark",      features: ["Unlimited users", "Custom billing", "Unlimited API", "Priority support"] },
];

export default function Landing() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <span className="navbar-brand fw-bold fs-4">SubScale</span>
        <div className="ms-auto d-flex gap-2">
          <Link to="/login"    className="btn btn-outline-light btn-sm">Login</Link>
          <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="bg-dark text-white py-5 text-center">
        <div className="container py-4">
          <h1 className="display-5 fw-bold">Automate Your Subscription Revenue</h1>
          <p className="lead text-secondary mt-3" style={{ maxWidth: 580, margin: "0 auto" }}>
            SubScale handles recurring billing, dunning management, usage tracking, and real-time analytics — so you stop leaking revenue.
          </p>
          <div className="mt-4 d-flex gap-3 justify-content-center">
            <Link to="/register" className="btn btn-primary btn-lg px-4">Start Free</Link>
            <Link to="/login"    className="btn btn-outline-light btn-lg px-4">Sign In</Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="container py-5">
        <h2 className="text-center fw-bold mb-5">Everything your billing stack needs</h2>
        <div className="row g-4">
          {[
            { icon: "💳", title: "Billing Engine",      desc: "Pro-rated invoices, grace periods, and automated billing cycles." },
            { icon: "📊", title: "Usage Tracking",      desc: "Log API calls and storage usage for accurate metered billing." },
            { icon: "🔁", title: "Dunning Management",  desc: "Automated retry sequences recover failed payments without manual work." },
            { icon: "📈", title: "Analytics Dashboard", desc: "Track MRR, churn, and LTV in real-time with visual charts." },
          ].map(f => (
            <div className="col-md-3" key={f.title}>
              <div className="card h-100 text-center p-3">
                <div style={{ fontSize: 36 }}>{f.icon}</div>
                <h6 className="fw-bold mt-2">{f.title}</h6>
                <p className="text-muted small">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Pricing Plans</h2>
          <div className="row g-4 justify-content-center">
            {PLANS.map(p => (
              <div className="col-md-4" key={p.name}>
                <div className={`card h-100 ${p.popular ? "border-primary border-2 shadow" : ""}`}>
                  <div className="card-body d-flex flex-column">
                    {p.popular && <span className="badge bg-primary align-self-start mb-2">Most Popular</span>}
                    <h5 className="fw-bold">{p.name}</h5>
                    <h2 className={`text-${p.color} fw-bold`}>{p.price}<span className="fs-6 text-muted">/mo</span></h2>
                    <ul className="list-unstyled mt-3 flex-grow-1">
                      {p.features.map(f => <li key={f} className="mb-1">✓ {f}</li>)}
                    </ul>
                    <Link to="/register" className={`btn btn-${p.color} mt-3 w-100`}>Get Started</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-secondary text-center py-3">
        <small>© 2025 SubScale — Built for Vasavi College FSD Course</small>
      </footer>
    </>
  );
}