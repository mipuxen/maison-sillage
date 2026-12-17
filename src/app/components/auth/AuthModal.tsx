import { FormEvent, useState } from "react";
import { Box, Button, Fade, Modal, Stack } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useAppDispatch } from "../../hooks";
import { login } from "../../slices/memberSlice";
import { imageUrl } from "../../../lib/data/products";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

// Demo login: faqat nik so'raladi, parol yo'q (backend yo'q).
// Demo login: asks only for a nickname, no password (no backend yet).
export default function AuthModal({ open, onClose }: AuthModalProps) {
  const dispatch = useAppDispatch();
  const [nick, setNick] = useState("");
  const [error, setError] = useState("");

  /** HANDLERS **/
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = nick.trim();
    if (clean.length < 3) {
      setError("At least 3 characters, please.");
      return;
    }
    dispatch(login(clean));
    setNick("");
    setError("");
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} closeAfterTransition>
      <Fade in={open}>
        <Box className="auth-modal">
          <button className="auth-close" onClick={onClose} aria-label="Close">
            <CloseIcon fontSize="small" />
          </button>
          <Box className="auth-left">
            <img src={imageUrl("nike-cortez")} alt="" />
          </Box>
          <Stack component="form" className="auth-right" onSubmit={handleSubmit}>
            <span className="auth-kicker">Maison Sillage</span>
            <h2>Welcome in</h2>
            <p>Pick a nickname to keep your basket, orders and profile in this browser.</p>
            <label htmlFor="auth-nick">Nickname</label>
            <input
              id="auth-nick"
              value={nick}
              autoFocus
              maxLength={20}
              placeholder="e.g. Bruce"
              onChange={(e) => setNick(e.target.value)}
            />
            <span className="auth-error">{error}</span>
            <Button type="submit" variant="contained" color="primary">
              Log in
            </Button>
            <small>Demo only: no password, nothing leaves your browser.</small>
          </Stack>
        </Box>
      </Fade>
    </Modal>
  );
}
