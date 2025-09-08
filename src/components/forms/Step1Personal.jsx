import React, { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Autocomplete,
  Grid,
  FormControl,
  FormHelperText,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";

const nationalities = [
  "Afghanistan","Albania","Algeria","Argentina","Australia","Austria","Azerbaijan",
  "Bangladesh","Belgium","Brazil","Canada","China","Egypt","France","Germany",
  "India","Indonesia","Iran","Italy","Japan","Kazakhstan","Kyrgyzstan","Malaysia",
  "Pakistan","Russia","Saudi Arabia","South Korea","Spain","Turkey","Turkmenistan",
  "United Arab Emirates","United Kingdom","United States of America","Uzbekistan",
  "Vietnam","Other"
];

const genders = ["Male", "Female", "Other"];

export default function Step1Personal({ formData, handleNext, handleBack }) {
  const [data, setData] = useState({
    fullName: formData.fullName || "",
    passport: formData.passport || "",
    nationality: formData.nationality || "",
    gender: formData.gender || "",
    dob: formData.dob || "",
    email: formData.email || "",
    phone: formData.phone || "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: false });
  };

  const handleNationalityChange = (event, value) => {
    setData({ ...data, nationality: value });
    setErrors({ ...errors, nationality: false });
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
    if (validate()) handleNext(data);
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
      <Paper
        elevation={10}
        sx={{
          p: 4,
          maxWidth: 700,
          width: "100%",
          borderRadius: 3,
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(12px)",
        }}
      >
        <Typography
          variant="h5"
          gutterBottom
          fontWeight="bold"
          align="center"
          sx={{ mb: 3, color: "#fff" }}
        >
          Personal Information
        </Typography>

        <Grid container spacing={3}>
          {/* Full Name */}
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="Full Name *"
              name="fullName"
              value={data.fullName}
              onChange={handleChange}
              error={errors.fullName}
              helperText={errors.fullName ? "Full Name is required" : ""}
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

          {/* Passport */}
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="Passport/ID *"
              name="passport"
              value={data.passport}
              onChange={handleChange}
              error={errors.passport}
              helperText={errors.passport ? "Passport/ID is required" : ""}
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

          {/* Nationality */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required error={errors.nationality}>
              <Autocomplete
                options={nationalities}
                value={data.nationality}
                onChange={handleNationalityChange}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Nationality *"
                    InputLabelProps={{ style: { color: "#fff" } }}
                    InputProps={{
                      ...params.InputProps,
                      style: { color: "#fff" },
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": { borderColor: "rgba(255,255,255,0.6)" },
                        "&:hover fieldset": { borderColor: "#fff" },
                        "&.Mui-focused fieldset": { borderColor: "#ff4081" },
                      },
                    }}
                  />
                )}
              />
              {errors.nationality && (
                <FormHelperText sx={{ color: "#ff4081" }}>
                  Please select nationality
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          {/* Date of Birth */}
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              type="date"
              label="Date of Birth *"
              name="dob"
              value={data.dob}
              onChange={handleChange}
              InputLabelProps={{ shrink: true, style: { color: "#fff" } }}
              InputProps={{ style: { color: "#fff" } }}
              error={errors.dob}
              helperText={errors.dob ? "Date of Birth is required" : ""}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "rgba(255,255,255,0.6)" },
                  "&:hover fieldset": { borderColor: "#fff" },
                  "&.Mui-focused fieldset": { borderColor: "#ff4081" },
                },
              }}
            />
          </Grid>

          {/* Email */}
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              type="email"
              label="Email *"
              name="email"
              value={data.email}
              onChange={handleChange}
              error={errors.email}
              helperText={errors.email ? "Email is required" : ""}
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

          {/* Phone */}
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              type="tel"
              label="Phone *"
              name="phone"
              value={data.phone}
              onChange={handleChange}
              error={errors.phone}
              helperText={errors.phone ? "Phone is required" : ""}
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

          {/* Gender */}
          <Grid item xs={12}>
            <FormControl
              component="fieldset"
              required
              error={errors.gender}
              sx={{ width: "100%" }}
            >
              <Typography variant="subtitle1" sx={{ mb: 1, color: "#fff" }}>
                Gender *
              </Typography>
              <RadioGroup
                row
                name="gender"
                value={data.gender}
                onChange={handleChange}
                sx={{
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                }}
              >
                {genders.map((option) => (
                  <FormControlLabel
                    key={option}
                    value={option}
                    control={<Radio sx={{ color: "#fff", "&.Mui-checked": { color: "#ff4081" } }} />}
                    label={<Typography sx={{ color: "#fff" }}>{option}</Typography>}
                  />
                ))}
              </RadioGroup>
              {errors.gender && (
                <FormHelperText sx={{ color: "#ff4081" }}>
                  Please select gender
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        </Grid>

        {/* Buttons */}
        <Grid
          container
          spacing={2}
          sx={{ mt: 3, display: "flex", justifyContent: "space-between" }}
        >
          <Grid item xs={6}>
            {handleBack && (
              <Button
                variant="outlined"
                fullWidth
                onClick={handleBack}
                sx={{
                  borderRadius: "25px",
                  fontWeight: "bold",
                  borderColor: "#fff",
                  color: "#fff",
                  "&:hover": { background: "rgba(255,255,255,0.2)" },
                }}
              >
                ← Back
              </Button>
            )}
          </Grid>
          <Grid item xs={6}>
            <Button
              variant="contained"
              fullWidth
              onClick={handleSubmit}
              sx={{
                borderRadius: "25px",
                fontWeight: "bold",
                background: "linear-gradient(45deg, #ff4081, #ff9800)",
                color: "#fff",
                "&:hover": {
                  background: "linear-gradient(45deg, #ff9800, #ff4081)",
                },
              }}
            >
              Next →
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
