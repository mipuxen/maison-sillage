import React from "react";
import { Box, Button, Stack } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useHistory } from "react-router-dom";
import Swal from "sweetalert2";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { clearBasket, decrease, increase, removeItem } from "../../slices/basketSlice";
import { createOrder } from "../../slices/orderSlice";
import { fullName, imageUrl, productById } from "../../../lib/data/products";
import { basketTotals, money } from "../../../lib/format";
import { useI18n } from "../../../lib/i18n";

interface BasketProps {
  onLogin: () => void;
}

export default function Basket({ onLogin }: BasketProps) {
  const { t } = useI18n();
  const items = useAppSelector((s) => s.basket.items);
  const member = useAppSelector((s) => s.member.member);
  const dispatch = useAppDispatch();
  const history = useHistory();
  const { count, productsTotal, delivery, total } = basketTotals(items);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  /** HANDLERS **/
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  // Buyurtma berish: login bo'lmasa, login oynasini ochadi
  // Place order: opens the login dialog if not logged in
  const handleOrder = () => {
    if (!member) {
      handleClose();
      onLogin();
      return;
    }
    dispatch(
      createOrder({
        items: items.map((i) => ({ ...i, price: productById[i.productId].price })),
        productsTotal,
        delivery,
      }),
    );
    dispatch(clearBasket());
    handleClose();
    history.push("/orders");
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: t("basket.created"),
      showConfirmButton: false,
      timer: 2200,
    });
  };

  return (
    <Box className="hover-line basket-trigger">
      <IconButton
        aria-label="basket"
        aria-controls={open ? "basket-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        <Badge badgeContent={count} color="secondary">
          <ShoppingBagOutlinedIcon className="basket-icon" />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        id="basket-menu"
        open={open}
        onClose={handleClose}
        PaperProps={{ elevation: 0, className: "basket-paper" }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Stack className="basket-frame">
          <Box className="all-check-box">
            {items.length === 0 ? (
              <div>{t("basket.empty")}</div>
            ) : (
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <div>{t("basket.count", { n: count })}</div>
                <button className="clear-all" onClick={() => dispatch(clearBasket())}>
                  {t("basket.clear")}
                </button>
              </Stack>
            )}
          </Box>

          <Box className="orders-main-wrapper">
            <Box className="orders-wrapper">
              {items.map((item) => {
                const p = productById[item.productId];
                if (!p) return null;
                const key = { productId: item.productId, size: item.size };
                return (
                  <Box className="basket-info-box" key={`${item.productId}-${item.size}`}>
                    <button
                      className="cancel-btn"
                      aria-label={t("user.remove")}
                      onClick={() => dispatch(removeItem(key))}
                    >
                      <CloseIcon fontSize="small" />
                    </button>
                    <div className="shoe-shot product-img">
                      <img src={imageUrl(p.id)} alt="" />
                    </div>
                    <div className="product-meta">
                      <span className="product-name">{fullName(p)}</span>
                      <span className="product-size">EU {item.size}</span>
                      <p className="product-price">
                        {money(p.price)} x {item.quantity}
                      </p>
                    </div>
                    <div className="col-2">
                      <button className="remove" onClick={() => dispatch(decrease(key))}>
                        −
                      </button>
                      <button className="add" onClick={() => dispatch(increase(key))}>
                        +
                      </button>
                    </div>
                  </Box>
                );
              })}
            </Box>
          </Box>

          {items.length !== 0 ? (
            <Box className="basket-order">
              <span className="price">
                {t("basket.total")} {money(total)}{" "}
                <small>
                  ({money(productsTotal)} + {delivery === 0 ? t("basket.free") : money(delivery)})
                </small>
              </span>
              <Button
                startIcon={<ShoppingBagOutlinedIcon />}
                variant="contained"
                color="primary"
                onClick={handleOrder}
              >
                {t("basket.order")}
              </Button>
            </Box>
          ) : null}
        </Stack>
      </Menu>
    </Box>
  );
}
