import { Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import OrderCard from "./OrderCard";
import EmptyOrders from "./EmptyOrders";
import { useAppSelector } from "../../hooks";
import { useI18n } from "../../../lib/i18n";

export default function FinishedOrders() {
  const { t } = useI18n();
  const orders = useAppSelector((s) => s.order.orders.filter((o) => o.status === "FINISH"));

  return (
    <TabPanel value={"3"}>
      <Stack>
        {orders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            actions={
              <span className="delivered">
                <CheckCircleOutlineIcon sx={{ fontSize: 18 }} /> {t("ord.delivered")}
              </span>
            }
          />
        ))}
        {orders.length === 0 && <EmptyOrders text={t("ord.emptyFinished")} />}
      </Stack>
    </TabPanel>
  );
}
