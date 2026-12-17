import { Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import OrderCard from "./OrderCard";
import EmptyOrders from "./EmptyOrders";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { finishOrder } from "../../slices/orderSlice";
import { useI18n } from "../../../lib/i18n";

export default function ProcessOrders() {
  const { t } = useI18n();
  const orders = useAppSelector((s) => s.order.orders.filter((o) => o.status === "PROCESS"));
  const dispatch = useAppDispatch();

  return (
    <TabPanel value={"2"}>
      <Stack>
        {orders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            actions={
              <>
                <span className="on-the-way">
                  <LocalShippingOutlinedIcon sx={{ fontSize: 18 }} /> {t("ord.onWay")}
                </span>
                <Button
                  variant="contained"
                  color="primary"
                  className="pay-button"
                  onClick={() => dispatch(finishOrder(order.id))}
                >
                  {t("ord.verify")}
                </Button>
              </>
            }
          />
        ))}
        {orders.length === 0 && <EmptyOrders text={t("ord.emptyProcess")} />}
      </Stack>
    </TabPanel>
  );
}
