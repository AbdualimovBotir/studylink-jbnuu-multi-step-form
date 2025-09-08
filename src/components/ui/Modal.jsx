import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import Button from "./Button";

const Modal = ({ open, title, children, onClose, onConfirm }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>{children}</DialogContent>
      <DialogActions>
        <Button variant="outlined" color="secondary" onClick={onClose}>
          Close
        </Button>
        {onConfirm && (
          <Button variant="contained" color="primary" onClick={onConfirm}>
            Confirm
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default Modal;
