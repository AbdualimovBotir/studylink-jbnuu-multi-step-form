import React from "react";
import { Button as MuiButton } from "@mui/material";

const Button = ({ children, variant = "contained", color = "primary", ...props }) => {
  return (
    <MuiButton
      variant={variant}
      color={color}
      sx={{ borderRadius: "8px", textTransform: "none", px: 3, py: 1 }}
      {...props}
    >
      {children}
    </MuiButton>
  );
};

export default Button;
