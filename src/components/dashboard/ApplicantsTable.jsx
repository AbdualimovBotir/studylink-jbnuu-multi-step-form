import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function ApplicantsTable() {
  const navigate = useNavigate();

  const rows = [
    { id: 1, name: "Ali Karimov", country: "Uzbekistan", program: "Bachelor", status: "Pending" },
    { id: 2, name: "John Smith", country: "USA", program: "Master", status: "Approved" },
  ];

  const columns = [
    { field: "name", headerName: "Full Name", flex: 1 },
    { field: "country", headerName: "Country", flex: 1 },
    { field: "program", headerName: "Program", flex: 1 },
    { field: "status", headerName: "Status", flex: 1 },
  ];

  return (
    <Box sx={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        onRowClick={(params) => navigate(`/dashboard/applicants/${params.id}`)}
      />
    </Box>
  );
}
