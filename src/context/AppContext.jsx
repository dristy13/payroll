import { createContext, useContext, useState } from "react";
import employeesData from "../data/employeesData";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [employees, setEmployees] = useState(employeesData);

  const [payrollRuns, setPayrollRuns] = useState([
    {
      id: 1,
      month: "April 2024",
      employees: 24,
      payout: 460000,
      status: "Paid",
    },
  ]);

  const addPayrollRun = (run) => {
    setPayrollRuns((prev) => [...prev, run]);
  };

  return (
    <AppContext.Provider
      value={{
        employees,
        payrollRuns,
        addPayrollRun,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
