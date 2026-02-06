import PageLayout from "../components/PageLayout";

export default function Employees() {
  return (
    <PageLayout title="Employees">
      <div className="flex justify-between mb-4">
        <input
          placeholder="Search employee"
          className="border px-3 py-1.5 text-sm rounded w-64"
        />
        <button className="px-4 py-1.5 text-sm bg-slate-900 text-white rounded">
          Add Employee
        </button>
      </div>

      <table className="w-full text-sm border">
        <thead className="bg-slate-50">
          <tr>
            <th className="p-2 text-left">Name</th>
            <th className="p-2">Department</th>
            <th className="p-2">Status</th>
            <th className="p-2">CTC</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t">
            <td className="p-2">Amit Sharma</td>
            <td className="p-2 text-center">Engineering</td>
            <td className="p-2 text-center text-green-600">Active</td>
            <td className="p-2 text-center">₹8,00,000</td>
          </tr>
        </tbody>
      </table>
    </PageLayout>
  );
}
