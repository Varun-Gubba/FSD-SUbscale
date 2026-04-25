import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Landing      from "./pages/Landing";
import Login        from "./pages/Login";
import Register     from "./pages/Register";
import Dashboard    from "./pages/Dashboard";
import BillingPortal from "./pages/BillingPortal";
import InvoiceList  from "./pages/InvoiceList";
import DunningAlert from "./pages/DunningAlert";

function ProtectedRoute({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"         element={<Landing />} />
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/billing"   element={<ProtectedRoute><BillingPortal /></ProtectedRoute>} />
        <Route path="/invoices"  element={<ProtectedRoute><InvoiceList /></ProtectedRoute>} />
        <Route path="/dunning"   element={<ProtectedRoute><DunningAlert /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}