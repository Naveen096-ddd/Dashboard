import React from 'react'
import AddExpense from "./components/AddExpense";
import ExpenseList from "./components/ExpenseList";
import Filters from "./components/Filters";
import MonthlyChart from "./components/MonthlyChart";
const DailyTracker = () => {
  return (
    <div>
    <div style={{ padding: "20px" }}>
      <h1>Daily Expense Tracker</h1>

      <AddExpense />
      <Filters />
      <ExpenseList />
      <h2>Monthly Summary</h2>
      <MonthlyChart />
    </div>
    </div>
  )
}

export default DailyTracker;
