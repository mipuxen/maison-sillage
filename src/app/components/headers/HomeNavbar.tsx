import { Box, Button, Container, Stack } from "@mui/material";
import { useHistory } from "react-router-dom";
import NavMenu from "./NavMenu";
import { useAppSelector } from "../../hooks";
import { imageUrl } from "../../../lib/data/products";

interface NavbarProps {
  onLogin: () => void;
}

export default function HomeNavbar({ onLogin }: NavbarProps) {
  const member = useAppSelector((s) => s.member.member);
  const history = useHistory();

  return (
    <div className="home-navbar">
      <Container className="navbar-container">
        <NavMenu onLogin={onLogin} />
        <Stack className="header-frame" direction="row">
          <Stack className="detail">
            <Box className="head-kicker">Winter drop · 2026</Box>
            <Box className="head-main-txt">
              Every step
              <br />
              leaves a <em>trace</em>
            </Box>
            <Box className="wel-txt">The pair, not just a pair</Box>
            <Box className="service-txt">15 models · 8 brands · free delivery over $150</Box>
            <Stack className="signup" direction="row">
              <Button
                variant="contained"
                color="primary"
                className="signup-button"
                onClick={() => history.push("/products")}
              >
                Shop the wall
              </Button>
              {!member ? (
                <Button variant="outlined" className="ghost-button" onClick={onLogin}>
                  Sign up
                </Button>
              ) : null}
            </Stack>
          </Stack>
          <Box className="logo-frame">
            <div className="hero-disc" />
            <img className="hero-shoe" src={imageUrl("nike-p6000-bronze")} alt="Nike P-6000" />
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
