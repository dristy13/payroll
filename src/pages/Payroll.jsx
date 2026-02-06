import PageLayout from "../components/PageLayout";

export default function Payroll() {
  return (
    <PageLayout title="Pay Runs">
      <div className="flex justify-between mb-4">
        <select className="border px-3 py-1.5 text-sm rounded">
          <option>May 2024</option>
          <option>April 2024</option>
        </select>

        <button className="px-4 py-1.5 text-sm bg-indigo-600 text-white rounded">
          Run Payroll
        </button>
      </div>

      <div className="p-4 text-sm border rounded">
        <p>
          Status: <span className="text-green-600">Approved</span>
        </p>
        <p>Total Employees: 25</p>
        <p>Total Payout: ₹12,40,000</p>
      </div>
    </PageLayout>
  );
}
