import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Payroll from "./pages/Payroll";
import PayrollHistory from "./pages/PayrollHistory";
import Payslip from "./pages/Payslip";
import Attendance from "./pages/Attendance";
import Approvals from "./pages/Approvals";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Taxes from "./pages/Taxes";
import Loans from "./pages/Loans";

import { ThemeProvider } from "./context/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="flex min-h-screen bg-slate-100">
          {/* SIDEBAR */}
          <Sidebar />

          {/* MAIN CONTENT */}
          <div className="flex flex-col flex-1">
            {/* HEADER */}
            <Header />

            {/* PAGE AREA */}
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/employees" element={<Employees />} />
                <Route path="/payroll" element={<Payroll />} />
                <Route path="/payroll-history" element={<PayrollHistory />} />
                <Route path="/payslip" element={<Payslip />} />
                <Route path="/attendance" element={<Attendance />} />
                <Route path="/approvals" element={<Approvals />} />
                <Route path="/taxes" element={<Taxes />} />
                <Route path="/loans" element={<Loans />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
