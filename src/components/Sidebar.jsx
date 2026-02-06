import { NavLink } from "react-router-dom";

const items = [
  { label: "Dashboard", path: "/" },
  { label: "Employees", path: "/employees" },
  { label: "Pay Runs", path: "/payroll" },
  { label: "Leave & Attendance", path: "/attendance" },
  { label: "Approvals", path: "/approvals" },
  { label: "Taxes & Forms", path: "/taxes" },
  { label: "Loans", path: "/loans" },
  { label: "Reports", path: "/reports" },
  { label: "Settings", path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="relative w-64 min-h-screen p-4 bg-white border-r">
      <nav className="space-y-1 text-sm">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `block px-3 py-2 rounded cursor-pointer
               ${
                 isActive
                   ? "bg-slate-900 text-white"
                   : "text-slate-700 hover:bg-slate-100"
               }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="absolute text-xs bottom-6 left-4 text-slate-500">
        Contact Support
      </div>
    </aside>
  );
}
