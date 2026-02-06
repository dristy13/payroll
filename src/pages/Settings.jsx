import PageLayout from "../components/PageLayout";

export default function Settings() {
  return (
    <PageLayout title="Settings">
      <div className="space-y-3 text-sm">
        <input
          className="border px-3 py-1.5 rounded w-full"
          placeholder="Company Name"
        />
        <input
          className="border px-3 py-1.5 rounded w-full"
          placeholder="PF %"
        />
        <input
          className="border px-3 py-1.5 rounded w-full"
          placeholder="ESI %"
        />
        <button className="px-4 py-1.5 bg-slate-900 text-white rounded">
          Save Settings
        </button>
      </div>
    </PageLayout>
  );
}
