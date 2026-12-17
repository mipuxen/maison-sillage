import { FormEvent, useState } from "react";
import { Box, Button, Fade, Modal, Stack } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useAppDispatch } from "../../hooks";
import { login } from "../../slices/memberSlice";
import { imageUrl } from "../../../lib/data/products";
import { useI18n } from "../../../lib/i18n";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

// Demo login: faqat nik so'raladi, parol yo'q (backend yo'q).
// Demo login: asks only for a nickname, no password (no backend yet).
export default function AuthModal({ open, onClose }: AuthModalProps) {
  const { t } = useI18n();
  const dispatch = useAppDispatch();
  const [nick, setNick] = useState("");
  const [error, setError] = useState("");

  /** HANDLERS **/
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = nick.trim();
    if (clean.length < 3) {
      setError(t("auth.nickError"));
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
          <button className="auth-close" onClick={onClose} aria-label={t("auth.close")}>
            <CloseIcon fontSize="small" />
          </button>
          <Box className="auth-left">
            <img src={imageUrl("nike-cortez")} alt="" />
          </Box>
          <Stack component="form" className="auth-right" onSubmit={handleSubmit}>
            <span className="auth-kicker">Maison Sillage</span>
            <h2>{t("auth.welcome")}</h2>
            <p>{t("auth.text")}</p>
            <label htmlFor="auth-nick">{t("auth.nick")}</label>
            <input
              id="auth-nick"
              value={nick}
              autoFocus
              maxLength={20}
              placeholder={t("auth.nickPh")}
              onChange={(e) => setNick(e.target.value)}
            />
            <span className="auth-error">{error}</span>
            <Button type="submit" variant="contained" color="primary">
              {t("auth.login")}
            </Button>
            <small>{t("auth.demo")}</small>
          </Stack>
        </Box>
      </Fade>
    </Modal>
  );
}
