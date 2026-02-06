export default function PageLayout({ title, children }) {
  return (
    <div className="p-6">
      <h1 className="mb-4 text-lg font-semibold">{title}</h1>
      <div className="p-4 bg-white border rounded">{children}</div>
    </div>
  );
}
