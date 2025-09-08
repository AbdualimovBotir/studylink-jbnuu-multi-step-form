import React from "react";
import {
  Button,
  Grid,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
  Paper,
  Box,
} from "@mui/material";
import { InsertDriveFile } from "@mui/icons-material";

export default function Step5Review({ formData, handleSubmit }) {
  const fieldLabels = {
    fullName: "Full Name",
    email: "Email",
    phone: "Phone Number",
    education: "Previous Education",
    gpa: "GPA / Grades",
    major: "Major",
    gradYear: "Graduation Year",
    program: "Desired Program",
    faculty: "Faculty / University",
    language: "Language of Study",
    nationality: "Nationality",
    gender: "Gender",
    passportFile: "Passport Scan",
    photoFile: "Photo",
    recommendationFile: "Recommendation Letter",
    certificateFile: "IELTS/TOEFL Certificate",
  };

  return (
    <Paper
      elevation={10}
      sx={{
        p: 4,
        borderRadius: "20px",
        width: "100%",
        maxWidth: 700,
        margin: "auto",
        background: "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
      }}
    >
      <Typography
        variant="h5"
        fontWeight="bold"
        gutterBottom
        align="center"
        sx={{ color: "#fff", mb: 2 }}
      >
        Review Your Information
      </Typography>
      <Divider sx={{ borderColor: "rgba(255,255,255,0.3)", mb: 3 }} />

      <List>
        {Object.entries(formData).map(([key, value]) => (
          <ListItem
            key={key}
            sx={{
              py: 1.5,
              borderBottom: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <ListItemText
              primary={
                <Typography sx={{ fontWeight: "bold", color: "#fff" }}>
                  {fieldLabels[key] || key}
                </Typography>
              }
              secondary={
                typeof value === "string" ? (
                  <Typography sx={{ color: "rgba(255,255,255,0.8)" }}>
                    {value}
                  </Typography>
                ) : value ? (
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <InsertDriveFile
                      sx={{ color: "#ff9800", mr: 1, fontSize: 20 }}
                    />
                    <Typography sx={{ color: "#ff9800" }}>
                      {value.name || "File Uploaded"}
                    </Typography>
                  </Box>
                ) : (
                  <Typography sx={{ color: "rgba(255,255,255,0.5)" }}>
                    Not provided
                  </Typography>
                )
              }
            />
          </ListItem>
        ))}
      </List>

      <Grid container sx={{ mt: 4 }}>
        <Grid item xs={12} textAlign="center">
          <Button
            variant="contained"
            size="large"
            onClick={handleSubmit}
            sx={{
              borderRadius: "25px",
              px: 4,
              py: 1.5,
              fontWeight: "bold",
              fontSize: "1rem",
              background: "linear-gradient(45deg, #ff4081, #ff9800)",
              color: "#fff",
              boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
              "&:hover": {
                background: "linear-gradient(45deg, #ff9800, #ff4081)",
              },
            }}
          >
            ✅ Submit Application
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}
