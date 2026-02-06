import { useApp } from "../context/AppContext";

export default function Dashboard() {
  const { employees } = useApp();

  return (
    <div className="min-h-screen px-8 py-6 bg-slate-50">
      {/* PAGE TITLE */}
      <div className="mb-4">
        <h1 className="text-[18px] font-medium text-slate-900">
          Welcome Meera Krishnan!
        </h1>
      </div>

      <div className="grid grid-cols-12 gap-5">
        {/* LEFT MAIN COLUMN */}
        <div className="col-span-9 space-y-5">
          {/* PAYROLL RUN CARD */}
          <div className="px-5 py-4 bg-white border rounded-md border-slate-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-[13px] text-slate-600">
                  Process Pay Run for May 2024
                </p>
                <span className="inline-block mt-1 text-[11px] px-2 py-[2px] rounded-sm bg-emerald-50 text-emerald-700">
                  APPROVED
                </span>
              </div>

              <button className="text-[13px] px-4 py-1.5 bg-slate-900 text-white rounded">
                View Details
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <Metric label="EMPLOYEES' NET PAY" value="₹17,25,23,654.00" />
              <Metric label="PAYMENT DATE" value="31 May 2024" />
              <Metric label="NO. OF EMPLOYEES" value={employees.length} />
            </div>
          </div>

          {/* DEDUCTION SUMMARY */}
          <div className="px-5 py-4 bg-white border rounded-md border-slate-200">
            <div className="flex justify-between mb-3">
              <p className="text-[14px] font-medium text-slate-800">
                Deduction Summary
              </p>
              <span className="text-[11px] text-slate-500">Previous Month</span>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <Deduction label="EPF" value="₹39,73,913.00" />
              <Deduction label="ESI" value="₹91,010.00" />
              <Deduction label="TDS DEDUCTION" value="₹1,15,89,089.00" />
            </div>
          </div>

          {/* PAYROLL COST PLACEHOLDER */}
          <div className="bg-white border border-slate-200 rounded-md px-5 py-4 h-[220px] flex items-center justify-center text-[13px] text-slate-400">
            Payroll Cost Summary
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="col-span-3 space-y-5">
          {/* TO DO */}
          <div className="px-4 py-4 bg-white border rounded-md border-slate-200">
            <p className="text-[14px] font-medium mb-3 text-slate-800">
              To Do Tasks
            </p>

            <Task label="Reimbursement Claims" count="136" />
            <Task label="Proof of Investments" count="96" />
            <Task label="Salary Revisions" count="55" />
          </div>

          {/* EMPLOYEE SUMMARY */}
          <div className="px-4 py-5 text-center bg-white border rounded-md border-slate-200">
            <p className="text-[12px] text-slate-500">Active Employees</p>
            <p className="text-[28px] font-semibold text-slate-900 mt-1">
              {employees.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- SMALL BUILDING BLOCKS ---------- */

function Metric({ label, value }) {
  return (
    <div>
      <p className="text-[11px] text-slate-500">{label}</p>
      <p className="text-[20px] font-semibold text-slate-900 mt-1">{value}</p>
    </div>
  );
}

function Deduction({ label, value }) {
  return (
    <div>
      <p className="text-[11px] text-slate-500">{label}</p>
      <p className="text-[15px] font-medium text-slate-900 mt-1">{value}</p>
      <button className="text-[12px] text-indigo-600 mt-1">View Details</button>
    </div>
  );
}

function Task({ label, count }) {
  return (
    <div className="flex justify-between items-center py-2 text-[13px] border-b last:border-none">
      <span className="text-slate-700">
        {count} {label}
      </span>
      <button className="text-indigo-600 text-[13px]">Approve</button>
    </div>
  );
}
