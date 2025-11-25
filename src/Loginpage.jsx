import React,{useState} from "react";
import {Avatar,Button,TextField,Grid,Box,Typography,CssBaseline,Link,Paper,MenuItem,} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useNavigate } from 'react-router-dom';
function loginpage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [issueType, setIssueType] = useState("");
  const navigate = useNavigate();
  const issueTypes = [
    { value: "bug", label: "Bug Report" },
    { value: "feature", label: "Feature Request" },
    { value: "general", label: "General Inquiry" },
  ];
 const handleSubmit = async (event) => {
    event.preventDefault();

    const data = { name, email, password, role, issueType };
    console.log(name, email, password, role, issueType);

    try {
      const response = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      alert(result.message);
    } catch (err) {
      console.error(err);
      alert("Error submitting form");
    }
  };
  const handleLogin = () => {
    navigate('/login');
  };
  return (
    <>
    <Grid container component="main" sx={{height: "100vh",display: "flex",justifyContent: "center",alignItems: "center",borderRadius: "10px",boxShadow: 3,}}>
      <CssBaseline />
      <Grid
        item
        xs={false}
        sm={4}
        md={7}
        sx={{
          backgroundImage: "url(https://source.unsplash.com/random)",
          backgroundRepeat: "no-repeat",
          backgroundColor: (t) =>
            t.palette.mode === "light" ? t.palette.grey[50] : t.palette.grey[900],
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
        <Box
          sx={{
            my: 8,
            mx: 4,
            width: "500px",
            height: "550px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Sign in
          </Typography>
          <Box component="form" noValidate sx={{ mt: 1 }} onSubmit={handleSubmit}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="name"
              label="Name"
              name="name"
              autoComplete="name"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <TextField
              margin="role"
              required
              fullWidth
              id="role"
              label="Role"
              name="role"
              autoComplete="role"
              autoFocus
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
            <TextField
              select
              fullWidth
              label="Type of Issue"
              name="issueType"
              margin="normal"
              defaultValue=""
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
            >
              {issueTypes.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }} onClick={handleLogin}>
              Sign In
            </Button>
            <Grid container>
             
              <Grid item>
                <Link href="/login" variant="body2">
                  {"Already have an account? login"}
                </Link>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Grid>
    </Grid>
    </>
  );
}
export default loginpage;