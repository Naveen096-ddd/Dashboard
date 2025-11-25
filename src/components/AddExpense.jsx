import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import {
  Box,
  TextField,
  Select,
  MenuItem,
  Button,
  FormControl,
  InputLabel
} from "@mui/material";

function AddExpense() {
  const { addExpense } = useExpenses();

  const [form, setForm] = useState({
    title: "",
    amount: "",
    date: "",
    category: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addExpense({ ...form, id: Date.now() });
    setForm({ title: "", amount: "", date: "", category: "" });
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 4
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2, width: 300 }}
      >
        <TextField
          label="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          fullWidth
        />

        <TextField
          type="number"
          label="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          fullWidth
        />

        <TextField
          type="date"
          label="Date"
          InputLabelProps={{ shrink: true }}
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          fullWidth
        />

        <FormControl fullWidth>
          <InputLabel>Category</InputLabel>
          <Select
            value={form.category}
            label="Category"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <MenuItem value="">All Categories</MenuItem>
            <MenuItem value="food">Food</MenuItem>
            <MenuItem value="travel">Travel</MenuItem>
            <MenuItem value="shopping">Shopping</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </Select>
        </FormControl>

        <Button type="submit" variant="contained">
          Add Expense
        </Button>
      </Box>
    </Box>
  );
}

export default AddExpense;
