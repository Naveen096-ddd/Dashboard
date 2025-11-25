import { useExpenses } from "../context/ExpenseContext";
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from "@mui/material";

function Filters() {
  const { filters, setFilters } = useExpenses();

  return (
    <Box sx={{ display: "flex", gap: 2, alignItems: "center",justifyContent: "center",marginTop: "20px", marginBottom: "20px" }}>
      <TextField
        type="date"
        label="Filter by Date"
        InputLabelProps={{ shrink: true }}
        value={filters.date}
        onChange={(e) => setFilters({ ...filters, date: e.target.value })}
        size="small"
      />
      <FormControl size="small" sx={{ minWidth: 150 }}>
        <InputLabel>Category</InputLabel>
        <Select
          value={filters.category}
          label="Category"
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <MenuItem value="">All Categories</MenuItem>
          <MenuItem value="food">Food</MenuItem>
          <MenuItem value="travel">Travel</MenuItem>
          <MenuItem value="shopping">Shopping</MenuItem>
          <MenuItem value="other">Other</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
export default Filters;