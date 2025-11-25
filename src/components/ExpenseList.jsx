import { useExpenses } from "../context/ExpenseContext";
import {
  List,
  ListItem,
  ListItemText,
  IconButton,
  Divider,
  Typography,
  Box
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

function ExpenseList() {
  const { expenses, filters, deleteExpense } = useExpenses();
  const filtered = expenses.filter((e) => {
    const dateMatch = filters.date ? e.date === filters.date : true;
    const catMatch = filters.category ? e.category === filters.category : true;
    return dateMatch && catMatch;
  });

  if (filtered.length === 0) {
    return (
      <Typography variant="body1" sx={{ mt: 2 }}>
        No expenses found.
      </Typography>
    );
  }

  return (
    <Box sx={{ maxWidth: 500, margin: "20px auto" }}>
      <List>
        {filtered.map((e) => (
          <div key={e.id}>
            <ListItem
              secondaryAction={
                <IconButton edge="end" onClick={() => deleteExpense(e.id)}>
                  <DeleteIcon />
                </IconButton>
              }
            >
              <ListItemText
                primary={`${e.title} — ₹${e.amount}`}
                secondary={`${e.date} — ${e.category}`}
              />
            </ListItem>
            <Divider />
          </div>
        ))}
      </List>
    </Box>
  );
}
export default ExpenseList;