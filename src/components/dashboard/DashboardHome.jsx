import React from "react";
import { Grid, Paper, Typography } from "@mui/material";

export default function DashboardHome() {
  const stats = [
    { label: "Total Applicants", value: 120 },
    { label: "Pending", value: 50 },
    { label: "Approved", value: 40 },
    { label: "Rejected", value: 30 },
  ];

  return (
    <Grid container spacing={3}>
      {stats.map((stat) => (
        <Grid item xs={12} sm={6} md={3} key={stat.label}>
          <Paper sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="h6">{stat.label}</Typography>
            <Typography variant="h4">{stat.value}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
