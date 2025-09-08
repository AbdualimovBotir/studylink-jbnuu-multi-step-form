import React from "react";
import { useParams } from "react-router-dom";
import { Paper, Typography } from "@mui/material";

export default function ApplicantDetails() {
  const { id } = useParams();

  // Mock data (real projectda backenddan keladi)
  const applicant = {
    id,
    name: "Ali Karimov",
    email: "ali@example.com",
    program: "Bachelor",
    status: "Pending",
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Applicant Details</Typography>
      <Typography>Name: {applicant.name}</Typography>
      <Typography>Email: {applicant.email}</Typography>
      <Typography>Program: {applicant.program}</Typography>
      <Typography>Status: {applicant.status}</Typography>
    </Paper>
  );
}
