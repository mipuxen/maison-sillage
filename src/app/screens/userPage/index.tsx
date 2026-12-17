import { Box, Container, Stack } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import { Settings } from "./Settings";
import LoginRequired from "../../components/guard/LoginRequired";
import { useAppSelector } from "../../hooks";
import { initials } from "../../../lib/format";
import "../../../css/userPage.css";
import { useI18n } from "../../../lib/i18n";

interface UserPageProps {
  onLogin: () => void;
}

export default function UserPage({ onLogin }: UserPageProps) {
  const { t } = useI18n();
  const member = useAppSelector((s) => s.member.member);
  const orders = useAppSelector((s) => s.order.orders);

  if (!member) {
    return <LoginRequired onLogin={onLogin} text={t("auth.needPage")} />;
  }

  // Jami sotib olingan juftlar / total pairs ordered
  const pairs = orders.reduce(
    (sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0),
    0,
  );

  return (
    <div className="user-page">
      <Container>
        <Stack className="my-page-frame">
          <Stack className="my-page-left">
            <Box display="flex" flexDirection="column">
              <Box className="menu-name">{t("user.modify")}</Box>
              <Box className="menu-content">
                <Settings />
              </Box>
            </Box>
          </Stack>

          <Stack className="my-page-right">
            <Box className="order-info-box">
              <Box display="flex" flexDirection="column" alignItems="center">
                <div className="order-user-img">
                  {member.image ? (
                    <img src={member.image} className="order-user-avatar" alt="" />
                  ) : (
                    <div className="order-user-avatar initials">{initials(member.nick)}</div>
                  )}
                </div>
                <span className="order-user-name">{member.nick}</span>
                <span className="order-user-prof">{t("ord.member")}</span>
                <span className="order-user-prof">{member.address || t("user.noAddress")}</span>
              </Box>
              <Stack className="user-stats">
                <div>
                  <strong>{orders.length}</strong>
                  <span>{t("user.orders")}</span>
                </div>
                <div>
                  <strong>{pairs}</strong>
                  <span>{t("user.pairs")}</span>
                </div>
              </Stack>
              <Box className="user-media-box">
                <GitHubIcon />
                <InstagramIcon />
                <TelegramIcon />
              </Box>
              <p className="user-desc">{member.desc || t("user.noDesc")}</p>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
