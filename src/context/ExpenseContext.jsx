import { createContext, useContext, useEffect, useState } from "react";

const ExpenseContext = createContext();

export const useExpenses = () => useContext(ExpenseContext);

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState(() => {
  const saved = localStorage.getItem("expenses");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Error parsing expenses from localStorage:", e);
      return [];
    }
  }
  return [];
});

  const [filters, setFilters] = useState({
    date: "",
    category: ""
  });
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => setExpenses((prev) => [...prev, expense]);
  const deleteExpense = (id) =>
    setExpenses((prev) => prev.filter((e) => e.id !== id));

  const value = {
    expenses,
    addExpense,
    deleteExpense,
    filters,
    setFilters
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
};
