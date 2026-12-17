import { useState, SyntheticEvent } from "react";
import { Container, Stack, Box } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import LoginRequired from "../../components/guard/LoginRequired";
import { useAppSelector } from "../../hooks";
import { initials } from "../../../lib/format";
import "../../../css/order.css";
import { useI18n } from "../../../lib/i18n";

interface OrdersPageProps {
  onLogin: () => void;
}

export default function OrdersPage({ onLogin }: OrdersPageProps) {
  const { t } = useI18n();
  const [value, setValue] = useState("1");
  const member = useAppSelector((s) => s.member.member);
  const orders = useAppSelector((s) => s.order.orders);

  const handleChange = (e: SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  if (!member) {
    return <LoginRequired onLogin={onLogin} text={t("auth.needOrders")} />;
  }

  // Har holatdagi soni / count per status
  const count = (s: string) => orders.filter((o) => o.status === s).length;

  return (
    <div className="order-page">
      <Container className="order-container">
        <Stack className="order-left">
          <TabContext value={value}>
            <Box className="order-nav-frame">
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <Tabs
                  value={value}
                  onChange={handleChange}
                  aria-label="order tabs"
                  className="table_list"
                  variant="scrollable"
                  scrollButtons="auto"
                >
                  <Tab label={t("ord.paused", { n: count("PAUSE") })} value={"1"} />
                  <Tab label={t("ord.process", { n: count("PROCESS") })} value={"2"} />
                  <Tab label={t("ord.finished", { n: count("FINISH") })} value={"3"} />
                </Tabs>
              </Box>
            </Box>
            <Stack className="order-main-content">
              <PausedOrders />
              <ProcessOrders />
              <FinishedOrders />
            </Stack>
          </TabContext>
        </Stack>

        <Stack className="order-right">
          <Box className="order-info-box">
            <Box className="member-box">
              <div className="order-user-img">
                {member.image ? (
                  <img src={member.image} className="order-user-avatar" alt="" />
                ) : (
                  <div className="order-user-avatar initials">{initials(member.nick)}</div>
                )}
              </div>
              <span className="order-user-name">{member.nick}</span>
              <span className="order-user-prof">{t("ord.member")}</span>
            </Box>
            <Box className="liner"></Box>
            <Box className="order-user-address">
              <LocationOnOutlinedIcon />
              <div className="spec-address-txt">{member.address || t("ord.noAddress")}</div>
            </Box>
          </Box>
          {/* Faqat ko'rinish uchun, hech narsa yuborilmaydi / layout only, nothing is sent */}
          <Box className="order-info-box card-box" sx={{ mt: "15px" }}>
            <div className="card-demo-note">{t("ord.cardNote")}</div>
            <input type="text" name="cardNumber" placeholder="Card number : **** 4090 2002 7495" className="card-input" autoComplete="off" />
            <div className="card-half-row">
              <input type="text" name="cardPeriod" placeholder="07 / 29" className="card-half-input" autoComplete="off" />
              <input type="text" name="cardCVV" placeholder="CVV : 010" className="card-half-input" autoComplete="off" />
            </div>
            <input type="text" name="cardCreator" placeholder={member.nick} className="card-input" autoComplete="off" />
            <div className="cards-box">
              <span>VISA</span>
              <span>MASTERCARD</span>
              <span>PAYPAL</span>
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
