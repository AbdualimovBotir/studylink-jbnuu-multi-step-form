import React from "react";
import { Card as MuiCard, CardContent, CardHeader } from "@mui/material";

const Card = ({ title, children, ...props }) => {
  return (
    <MuiCard
      sx={{ borderRadius: "12px", boxShadow: 3, mb: 2 }}
      {...props}
    >
      {title && <CardHeader title={title} />}
      <CardContent>{children}</CardContent>
    </MuiCard>
  );
};

export default Card;
