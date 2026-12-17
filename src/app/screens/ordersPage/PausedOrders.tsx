import { Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import Swal from "sweetalert2";
import OrderCard from "./OrderCard";
import EmptyOrders from "./EmptyOrders";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { cancelOrder, payOrder } from "../../slices/orderSlice";
import { useI18n } from "../../../lib/i18n";

export default function PausedOrders() {
  const { t } = useI18n();
  const orders = useAppSelector((s) => s.order.orders.filter((o) => o.status === "PAUSE"));
  const dispatch = useAppDispatch();

  /** HANDLERS **/
  const cancelHandler = async (id: string) => {
    const res = await Swal.fire({
      title: t("ord.cancelTitle"),
      text: t("ord.cancelText"),
      icon: "question",
      showCancelButton: true,
      confirmButtonText: t("ord.cancelYes"),
      cancelButtonText: t("ord.cancelKeep"),
      confirmButtonColor: "#232323",
    });
    if (res.isConfirmed) dispatch(cancelOrder(id));
  };

  const payHandler = (id: string) => {
    dispatch(payOrder(id));
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: t("ord.paid"),
      showConfirmButton: false,
      timer: 1800,
    });
  };

  return (
    <TabPanel value={"1"}>
      <Stack>
        {orders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            actions={
              <>
                <Button
                  variant="outlined"
                  className="cancel-button"
                  onClick={() => cancelHandler(order.id)}
                >
                  {t("ord.cancel")}
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  className="pay-button"
                  onClick={() => payHandler(order.id)}
                >
                  {t("ord.pay")}
                </Button>
              </>
            }
          />
        ))}
        {orders.length === 0 && <EmptyOrders text={t("ord.emptyPaused")} />}
      </Stack>
    </TabPanel>
  );
}
