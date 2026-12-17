import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import GitHubIcon from "@mui/icons-material/GitHub";
import styled from "styled-components";
import { useAppSelector } from "../../hooks";

const Footers = styled.div`
  width: 100%;
  display: flex;
  background: #232323;
  color: #e9e4dc;
`;

export default function Footer() {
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
              A concept sneaker store. Sillage is the trace a step leaves behind: we pick pairs
              that are worth leaving one with. Built as a study project with React, Redux and MUI.
            </Box>
            <Box className="sns-context">
              <a href="https://github.com/mipuxen" target="_blank" rel="noreferrer" aria-label="GitHub">
                <GitHubIcon />
              </a>
            </Box>
          </Stack>
          <Stack className="footer-cols">
            <Box>
              <Box className="foot-category-title">Sections</Box>
              <Box className="foot-category-link">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                {member && <Link to="/orders">Orders</Link>}
                <Link to="/help">Help</Link>
              </Box>
            </Box>
            <Box>
              <Box className="foot-category-title">Find us</Box>
              <Box className="foot-category-link">
                <Box className="find-us">
                  <span>L.</span>
                  <div>Seongsu-dong, Seoul</div>
                </Box>
                <Box className="find-us">
                  <span>H.</span>
                  <div>11:00 – 21:00, every day</div>
                </Box>
                <Box className="find-us">
                  <span>D.</span>
                  <div>Free delivery over $150</div>
                </Box>
              </Box>
            </Box>
          </Stack>
        </Stack>
        <Box className="footer-line" />
        <Stack className="copyright-txt">
          © 2026 Maison Sillage · Khoshimov Shukhratbek · Study project, nothing is sold.
        </Stack>
      </Container>
    </Footers>
  );
}
