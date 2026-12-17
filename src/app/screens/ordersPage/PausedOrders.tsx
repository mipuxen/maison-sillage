import { Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import Swal from "sweetalert2";
import OrderCard from "./OrderCard";
import EmptyOrders from "./EmptyOrders";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { cancelOrder, payOrder } from "../../slices/orderSlice";

export default function PausedOrders() {
  const orders = useAppSelector((s) => s.order.orders.filter((o) => o.status === "PAUSE"));
  const dispatch = useAppDispatch();

  /** HANDLERS **/
  const cancelHandler = async (id: string) => {
    const res = await Swal.fire({
      title: "Cancel this order?",
      text: "The pairs will not go back to your basket.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel",
      cancelButtonText: "Keep it",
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
      title: "Paid (demo). Moved to Process.",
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
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  className="pay-button"
                  onClick={() => payHandler(order.id)}
                >
                  Payment
                </Button>
              </>
            }
          />
        ))}
        {orders.length === 0 && <EmptyOrders text="No paused orders. Fill your basket and press Order." />}
      </Stack>
    </TabPanel>
  );
}
