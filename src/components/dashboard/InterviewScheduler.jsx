import React, { useState } from "react";
import { Paper, Typography, TextField, Button } from "@mui/material";

export default function InterviewScheduler() {
  const [interview, setInterview] = useState({ date: "", link: "" });

  const handleChange = (e) => {
    setInterview({ ...interview, [e.target.name]: e.target.value });
  };

  const handleSchedule = () => {
    alert(`Interview scheduled on ${interview.date}, Link: ${interview.link}`);
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Schedule Interview</Typography>
      <TextField
        fullWidth
        type="datetime-local"
        name="date"
        label="Interview Date"
        value={interview.date}
        onChange={handleChange}
        InputLabelProps={{ shrink: true }}
        sx={{ mt: 2 }}
      />
      <TextField
        fullWidth
        name="link"
        label="Meeting Link (Zoom/Google Meet)"
        value={interview.link}
        onChange={handleChange}
        sx={{ mt: 2 }}
      />
      <Button variant="contained" sx={{ mt: 2 }} onClick={handleSchedule}>
        Save Interview
      </Button>
    </Paper>
  );
}
