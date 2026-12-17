import { Box, Container, Stack } from "@mui/material";
import { useLocation } from "react-router-dom";
import NavMenu from "./NavMenu";
import { useI18n } from "../../../lib/i18n";

interface NavbarProps {
  onLogin: () => void;
}

// Har sahifa uchun sarlavha / title per page
const TITLES = {
  products: ["page.products", "page.productsSub"],
  orders: ["page.orders", "page.ordersSub"],
  "member-page": ["page.member", "page.memberSub"],
  help: ["page.help", "page.helpSub"],
} as const;

export default function OtherNavbar({ onLogin }: NavbarProps) {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const key = pathname.split("/")[1];
  const pair = TITLES[key as keyof typeof TITLES];
  const title = pair ? t(pair[0]) : "Maison Sillage";
  const sub = pair ? t(pair[1]) : "";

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
