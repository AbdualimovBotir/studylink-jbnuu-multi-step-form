import React from "react";
import { Paper, Typography, Button } from "@mui/material";

export default function Reports() {
  const handleExportExcel = () => {
    alert("Export to Excel...");
  };

  const handleExportPDF = () => {
    alert("Export to PDF...");
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Reports & Analytics</Typography>
      <Button variant="outlined" sx={{ mt: 2, mr: 2 }} onClick={handleExportExcel}>
        Export Excel
      </Button>
      <Button variant="outlined" sx={{ mt: 2 }} onClick={handleExportPDF}>
        Export PDF
      </Button>
    </Paper>
  );
}
