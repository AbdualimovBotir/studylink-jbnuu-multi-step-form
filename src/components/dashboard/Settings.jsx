import React, { useState } from "react";
import { Paper, Typography, TextField, Button } from "@mui/material";

export default function Settings() {
  const [settings, setSettings] = useState({ universityName: "", email: "" });

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    alert("Settings saved!");
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Admin Settings</Typography>
      <TextField
        fullWidth
        label="University Name"
        name="universityName"
        value={settings.universityName}
        onChange={handleChange}
        sx={{ mt: 2 }}
      />
      <TextField
        fullWidth
        label="Contact Email"
        name="email"
        value={settings.email}
        onChange={handleChange}
        sx={{ mt: 2 }}
      />
      <Button variant="contained" sx={{ mt: 2 }} onClick={handleSave}>
        Save
      </Button>
    </Paper>
  );
}
