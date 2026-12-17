import { Box, Container, Stack } from "@mui/material";
import { useLocation } from "react-router-dom";
import NavMenu from "./NavMenu";

interface NavbarProps {
  onLogin: () => void;
}

// Har sahifa uchun sarlavha / title per page
const TITLES: Record<string, [string, string]> = {
  products: ["The Wall", "Every pair we carry, in one place"],
  orders: ["Orders", "Paused, on the way, delivered"],
  "member-page": ["My Page", "Your details and photo"],
  help: ["Help", "Terms, answers and a way to reach us"],
};

export default function OtherNavbar({ onLogin }: NavbarProps) {
  const { pathname } = useLocation();
  const key = pathname.split("/")[1];
  const [title, sub] = TITLES[key] || ["Maison Sillage", ""];

  return (
    <div className="other-navbar">
      <Container className="navbar-container">
        <NavMenu onLogin={onLogin} />
        <Stack className="other-header">
          <Box className="other-title">{title}</Box>
          <Box className="other-sub">{sub}</Box>
        </Stack>
      </Container>
    </div>
  );
}
