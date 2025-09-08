import React, { useState, useContext } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
  CssBaseline,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(credentials);
      navigate("/admin");
    } catch (err) {
      setError("Login failed. Check email/password.");
    }
  };

  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",          // ✅ to‘liq ekran
          width: "100%",
          display: "flex",
          justifyContent: "center",   // ✅ gorizontal markaz
          alignItems: "center",       // ✅ vertikal markaz
          backgroundImage:
            "url('https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          px: 2,
        }}
      >
        {/* Login Kartochka */}
        <Box
          sx={{
            width: "100%",
            maxWidth: 400,
            background: "rgba(0,0,0,0.6)",  // ✅ yarim shaffof fon
            backdropFilter: "blur(12px)",
            borderRadius: 3,
            p: 4,
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            color: "#fff",
          }}
        >
          <Typography
            variant="h5"
            gutterBottom
            align="center"
            sx={{ fontWeight: "bold", mb: 3 }}
          >
            Admin Login
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              label="Email"
              name="email"
              fullWidth
              margin="normal"
              value={credentials.email}
              onChange={handleChange}
              InputLabelProps={{ style: { color: "#ccc" } }}
              InputProps={{
                style: { color: "#fff" },
              }}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              margin="normal"
              value={credentials.password}
              onChange={handleChange}
              InputLabelProps={{ style: { color: "#ccc" } }}
              InputProps={{
                style: { color: "#fff" },
              }}
            />
            {error && (
              <Typography color="error" sx={{ mt: 1 }}>
                {error}
              </Typography>
            )}
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3, py: 1.2, fontWeight: "bold" }}
            >
              Login
            </Button>
          </form>
        </Box>
      </Box>
    </>
  );
};

export default LoginPage;
