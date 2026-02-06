import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="flex items-center justify-between px-6 text-white h-14 bg-slate-900">
      <div className="flex items-center gap-4">
        <span className="text-lg font-semibold">Payroll</span>

        <input
          placeholder="Search Employee"
          className="ml-6 w-80 px-3 py-1.5 rounded bg-slate-800 text-sm outline-none"
        />
      </div>

      <div className="flex items-center gap-4 text-sm">
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="px-3 py-1 rounded bg-slate-700"
        >
          {theme === "light" ? "Dark" : "Light"}
        </button>

        <span>Zylker Corp</span>
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-600">
          MK
        </div>
      </div>
    </header>
  );
}
