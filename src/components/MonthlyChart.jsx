import { useExpenses } from "../context/ExpenseContext";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function MonthlyChart() {
  const { expenses } = useExpenses();

  const monthlyTotals = {};
  expenses.forEach((e) => {
    const month = e.date.slice(0, 7);
    monthlyTotals[month] = (monthlyTotals[month] || 0) + Number(e.amount);
  });

  const data = Object.keys(monthlyTotals).map((month) => ({
    month,
    amount: monthlyTotals[month],
  }));

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
      <BarChart width={500} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="amount" fill="#8884d8" />
      </BarChart>
    </div>
  );
}

export default MonthlyChart;
