import { useApp } from "../context/AppContext";

export default function PayrollHistory() {
  const { payrollRuns } = useApp();

  return (
    <div className="min-h-screen p-6 bg-slate-50">
      <h2 className="mb-4 text-xl font-semibold">Payroll History</h2>

      <div className="bg-white border shadow rounded-xl">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-500 border-b">
              <th>Month</th>
              <th>Employees</th>
              <th>Payout</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {payrollRuns.map((run) => (
              <tr key={run.id} className="border-b">
                <td>{run.month}</td>
                <td>{run.employees}</td>
                <td>₹{run.payout}</td>
                <td>{run.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
