import { ReactNode } from "react";
import { Box, Stack } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DragHandleIcon from "@mui/icons-material/DragHandle";
import AddIcon from "@mui/icons-material/Add";
import { Order } from "../../../lib/types/order";
import { fullName, imageUrl, productById } from "../../../lib/data/products";
import { money } from "../../../lib/format";
import { useI18n } from "../../../lib/i18n";

interface OrderCardProps {
  order: Order;
  actions?: ReactNode; // holatga qarab tugmalar / buttons depend on the status
}

// Paused, Process, Finished uchun umumiy karta / shared card for all three tabs
export default function OrderCard({ order, actions }: OrderCardProps) {
  const { t, lang } = useI18n();
  const date = new Date(order.createdAt).toLocaleDateString(lang === "en" ? "en-GB" : lang, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Box className="order-main-box">
      <Stack className="order-head">
        <span className="order-id">#{order.id}</span>
        <span className="order-date">{date}</span>
      </Stack>
      <Box className="order-box-scroll">
        {order.items.map((item) => {
          const p = productById[item.productId];
          if (!p) return null;
          return (
            <Box key={`${item.productId}-${item.size}`} className="orders-name-price">
              <div className="shoe-shot order-dish-img">
                <img src={imageUrl(p.id)} alt="" />
              </div>
              <p className="title-dish">
                {fullName(p)}
                <small>EU {item.size}</small>
              </p>
              <Box className="price-box">
                <p>{money(item.price)}</p>
                <CloseIcon sx={{ fontSize: 14 }} />
                <p>{item.quantity}</p>
                <DragHandleIcon sx={{ fontSize: 16 }} />
                {/* ko'paytirish / multiply */}
                <p className="line-total">{money(item.price * item.quantity)}</p>
              </Box>
            </Box>
          );
        })}
      </Box>

      <Box className="total-price-box">
        <Box className="box-total">
          <p>{t("ord.products")}</p>
          <p>{money(order.productsTotal)}</p>
          <AddIcon sx={{ fontSize: 16, mx: "8px" }} />
          <p>{t("ord.delivery")}</p>
          <p>{order.delivery === 0 ? t("ord.free") : money(order.delivery)}</p>
          <DragHandleIcon sx={{ fontSize: 16, mx: "8px" }} />
          <p>{t("ord.total")}</p>
          <p className="grand">{money(order.productsTotal + order.delivery)}</p>
        </Box>
        <Stack direction="row" gap="10px">
          {actions}
        </Stack>
      </Box>
    </Box>
  );
}
