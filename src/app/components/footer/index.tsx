import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import GitHubIcon from "@mui/icons-material/GitHub";
import styled from "styled-components";
import { useAppSelector } from "../../hooks";
import { useI18n } from "../../../lib/i18n";

const Footers = styled.div`
  width: 100%;
  display: flex;
  background: #232323;
  color: #e9e4dc;
`;

export default function Footer() {
  const { t } = useI18n();
  const member = useAppSelector((s) => s.member.member);

  return (
    <Footers>
      <Container>
        <Stack className="footer-top">
          <Stack className="footer-about">
            <Box className="foot-brand">
              <span>Maison</span>
              <strong>SILLAGE</strong>
            </Box>
            <Box className="foot-desc-txt">
              {t("foot.desc")}
            </Box>
            <Box className="sns-context">
              <a href="https://github.com/mipuxen" target="_blank" rel="noreferrer" aria-label="GitHub">
                <GitHubIcon />
              </a>
            </Box>
          </Stack>
          <Stack className="footer-cols">
            <Box>
              <Box className="foot-category-title">{t("foot.sections")}</Box>
              <Box className="foot-category-link">
                <Link to="/">{t("nav.home")}</Link>
                <Link to="/products">{t("nav.products")}</Link>
                {member && <Link to="/orders">{t("nav.orders")}</Link>}
                <Link to="/help">{t("nav.help")}</Link>
              </Box>
            </Box>
            <Box>
              <Box className="foot-category-title">{t("foot.find")}</Box>
              <Box className="foot-category-link">
                <Box className="find-us">
                  <span>L.</span>
                  <div>{t("foot.location")}</div>
                </Box>
                <Box className="find-us">
                  <span>H.</span>
                  <div>{t("foot.hours")}</div>
                </Box>
                <Box className="find-us">
                  <span>D.</span>
                  <div>{t("foot.delivery")}</div>
                </Box>
              </Box>
            </Box>
          </Stack>
        </Stack>
        <Box className="footer-line" />
        <Stack className="copyright-txt">
          © 2026 Maison Sillage · Khoshimov Shukhratbek · {t("foot.copy")}
        </Stack>
      </Container>
    </Footers>
  );
}
