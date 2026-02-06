import PageLayout from "../components/PageLayout";

export default function Approvals() {
  return (
    <PageLayout title="Approvals">
      <div className="space-y-3 text-sm">
        <div className="flex justify-between p-3 border rounded">
          <span>Salary Revision - Amit Sharma</span>
          <button className="text-indigo-600">Approve</button>
        </div>
        <div className="flex justify-between p-3 border rounded">
          <span>Reimbursement - ₹12,000</span>
          <button className="text-indigo-600">Approve</button>
        </div>
      </div>
    </PageLayout>
  );
}
