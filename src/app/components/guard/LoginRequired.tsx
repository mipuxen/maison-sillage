import { Box, Button, Container } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

interface LoginRequiredProps {
  onLogin: () => void;
  text: string;
}

// Login talab qilinadigan sahifalar uchun / for pages that need a login
export default function LoginRequired({ onLogin, text }: LoginRequiredProps) {
  return (
    <Container>
      <Box className="login-required">
        <LockOutlinedIcon />
        <p>{text}</p>
        <Button variant="contained" color="primary" onClick={onLogin}>
          Log in
        </Button>
      </Box>
    </Container>
  );
}
