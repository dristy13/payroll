import { useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Payslip() {
  const { id } = useParams();
  const { employees } = useApp();

  const emp = employees.find((e) => e.id === Number(id));
  if (!emp) return null;

  const pf = Math.round(emp.salary * 0.12);
  const net = emp.salary - pf;

  return (
    <div className="flex justify-center min-h-screen p-6 bg-slate-50">
      <div className="bg-white p-8 rounded-xl shadow border w-[700px]">
        <h2 className="text-xl font-semibold text-center">Salary Payslip</h2>

        <p className="mt-4">
          <b>Name:</b> {emp.name}
        </p>
        <p>
          <b>Department:</b> {emp.department}
        </p>

        <table className="w-full mt-6 text-sm border">
          <tbody>
            <tr>
              <td>Basic</td>
              <td>₹{emp.salary}</td>
            </tr>
            <tr>
              <td>PF</td>
              <td>₹{pf}</td>
            </tr>
            <tr>
              <td>
                <b>Net</b>
              </td>
              <td>
                <b>₹{net}</b>
              </td>
            </tr>
          </tbody>
        </table>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 mt-6 text-white bg-indigo-600 rounded"
        >
          Print / Save PDF
        </button>
      </div>
    </div>
  );
}
