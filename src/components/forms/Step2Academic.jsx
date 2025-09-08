import React, { useState } from "react";
import { TextField, Button, Grid, Box, Typography } from "@mui/material";

export default function Step2Academic({ formData, handleNext, handleBack }) {
  const [data, setData] = useState({
    education: formData.education || "",
    gpa: formData.gpa || "",
    major: formData.major || "",
    gradYear: formData.gradYear || "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: false });
  };

  const validate = () => {
    const newErrors = {};
    Object.keys(data).forEach((key) => {
      if (!data[key]) newErrors[key] = true;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      handleNext(data);
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 600,
        margin: "auto",
        p: 4,
        borderRadius: "20px",
        background: "rgba(255, 255, 255, 0.1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Typography
        variant="h5"
        align="center"
        gutterBottom
        sx={{ color: "#fff", fontWeight: "bold", mb: 3 }}
      >
        Academic Information
      </Typography>

      <Grid container spacing={3}>
        {/* Previous Education */}
        <Grid item xs={12}>
          <TextField
            fullWidth
            required
            label="Previous Education *"
            name="education"
            value={data.education}
            onChange={handleChange}
            error={errors.education}
            helperText={errors.education ? "This field is required" : ""}
            variant="outlined"
            InputLabelProps={{ style: { color: "#fff" } }}
            InputProps={{ style: { color: "#fff" } }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "rgba(255,255,255,0.6)" },
                "&:hover fieldset": { borderColor: "#fff" },
                "&.Mui-focused fieldset": { borderColor: "#ff4081" },
              },
            }}
          />
        </Grid>

        {/* GPA */}
        <Grid item xs={12}>
          <TextField
            fullWidth
            required
            label="GPA / Grades *"
            name="gpa"
            value={data.gpa}
            onChange={handleChange}
            error={errors.gpa}
            helperText={errors.gpa ? "This field is required" : ""}
            variant="outlined"
            InputLabelProps={{ style: { color: "#fff" } }}
            InputProps={{ style: { color: "#fff" } }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "rgba(255,255,255,0.6)" },
                "&:hover fieldset": { borderColor: "#fff" },
                "&.Mui-focused fieldset": { borderColor: "#ff4081" },
              },
            }}
          />
        </Grid>

        {/* Major */}
        <Grid item xs={12}>
          <TextField
            fullWidth
            required
            label="Major *"
            name="major"
            value={data.major}
            onChange={handleChange}
            error={errors.major}
            helperText={errors.major ? "This field is required" : ""}
            variant="outlined"
            InputLabelProps={{ style: { color: "#fff" } }}
            InputProps={{ style: { color: "#fff" } }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "rgba(255,255,255,0.6)" },
                "&:hover fieldset": { borderColor: "#fff" },
                "&.Mui-focused fieldset": { borderColor: "#ff4081" },
              },
            }}
          />
        </Grid>

        {/* Graduation Year */}
        <Grid item xs={12}>
          <TextField
            fullWidth
            required
            type="number"
            label="Graduation Year *"
            name="gradYear"
            value={data.gradYear}
            onChange={handleChange}
            error={errors.gradYear}
            helperText={errors.gradYear ? "This field is required" : ""}
            variant="outlined"
            InputLabelProps={{ style: { color: "#fff" } }}
            InputProps={{ style: { color: "#fff" } }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "rgba(255,255,255,0.6)" },
                "&:hover fieldset": { borderColor: "#fff" },
                "&.Mui-focused fieldset": { borderColor: "#ff4081" },
              },
            }}
          />
        </Grid>

        {/* Buttons */}
        <Grid
          item
          xs={12}
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
            mt: 3,
          }}
        >
          <Button
            variant="outlined"
            onClick={handleBack}
            sx={{
              borderRadius: "25px",
              fontWeight: "bold",
              borderColor: "#fff",
              color: "#fff",
              px: 3,
              "&:hover": { background: "rgba(255,255,255,0.2)" },
            }}
          >
            ← Back
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              borderRadius: "25px",
              fontWeight: "bold",
              px: 3,
              background: "linear-gradient(45deg, #ff4081, #ff9800)",
              color: "#fff",
              "&:hover": { background: "linear-gradient(45deg, #ff9800, #ff4081)" },
            }}
          >
            Next →
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
