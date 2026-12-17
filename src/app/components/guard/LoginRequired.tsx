import { Box, Button, Container } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useI18n } from "../../../lib/i18n";

interface LoginRequiredProps {
  onLogin: () => void;
  text: string;
}

// Login talab qilinadigan sahifalar uchun / for pages that need a login
export default function LoginRequired({ onLogin, text }: LoginRequiredProps) {
  const { t } = useI18n();
  return (
    <Container>
      <Box className="login-required">
        <LockOutlinedIcon />
        <p>{text}</p>
        <Button variant="contained" color="primary" onClick={onLogin}>
          {t("auth.login")}
        </Button>
      </Box>
    </Container>
  );
}
