import { Box, Button, Container, Stack } from "@mui/material";
import { useHistory } from "react-router-dom";
import NavMenu from "./NavMenu";
import { useAppSelector } from "../../hooks";
import { asset } from "../../../lib/data/products";
import { useI18n } from "../../../lib/i18n";

interface NavbarProps {
  onLogin: () => void;
}

export default function HomeNavbar({ onLogin }: NavbarProps) {
  const { t, rich } = useI18n();
  const member = useAppSelector((s) => s.member.member);
  const history = useHistory();

  return (
    <div className="home-navbar">
      <Container className="navbar-container">
        <NavMenu onLogin={onLogin} />
        <Stack className="header-frame" direction="row">
          <Stack className="detail">
            <Box className="head-kicker">{t("hero.kicker")}</Box>
            <Box className="head-main-txt">
              {t("hero.line1")}
              <br />
              {rich("hero.line2", "em", <em>{t("hero.em")}</em>)}
            </Box>
            <Box className="wel-txt">{t("hero.wel")}</Box>
            <Box className="service-txt">{t("hero.service")}</Box>
            <Stack className="signup" direction="row">
              <Button
                variant="contained"
                color="primary"
                className="signup-button"
                onClick={() => history.push("/products")}
              >
                {t("hero.shop")}
              </Button>
              {!member ? (
                <Button variant="outlined" className="ghost-button" onClick={onLogin}>
                  {t("hero.signup")}
                </Button>
              ) : null}
            </Stack>
          </Stack>
          <Box className="logo-frame">
            <div className="hero-disc" />
            <img className="hero-shoe" src={asset("/img/hero-shoe.webp")} alt="Nike P-6000" />
            <div className="hero-tag">
              <span>Nike P-6000</span>
              <strong>$120</strong>
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
