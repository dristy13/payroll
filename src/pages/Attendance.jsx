import PageLayout from "../components/PageLayout";

export default function Attendance() {
  return (
    <PageLayout title="Leave & Attendance">
      <table className="w-full text-sm border">
        <thead className="bg-slate-50">
          <tr>
            <th className="p-2">Employee</th>
            <th className="p-2">Present</th>
            <th className="p-2">Leave</th>
            <th className="p-2">LOP</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t">
            <td className="p-2">Amit Sharma</td>
            <td className="p-2 text-center">22</td>
            <td className="p-2 text-center">2</td>
            <td className="p-2 text-center">1</td>
          </tr>
        </tbody>
      </table>
    </PageLayout>
  );
}
