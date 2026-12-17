import { useState, MouseEvent } from "react";
import { Box, Button, Drawer, IconButton, Menu, MenuItem, Stack } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import { NavLink, useHistory } from "react-router-dom";
import Basket from "./Basket";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { logout } from "../../slices/memberSlice";
import { clearOrders } from "../../slices/orderSlice";
import { initials } from "../../../lib/format";

// Burak'da Home va Other navbar menyusi takrorlangan edi, bu yerda bitta komponent.
// Burak repeated this menu in both navbars; here it is one shared component.

interface NavMenuProps {
  onLogin: () => void;
}

export function Brand() {
  return (
    <NavLink to="/" className="brand">
      <span className="brand-top">Maison</span>
      <span className="brand-main">SILLAGE</span>
    </NavLink>
  );
}

export default function NavMenu({ onLogin }: NavMenuProps) {
  const member = useAppSelector((s) => s.member.member);
  const dispatch = useAppDispatch();
  const history = useHistory();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [drawer, setDrawer] = useState(false);

  /** HANDLERS **/
  const openUserMenu = (e: MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget);
  const closeUserMenu = () => setAnchorEl(null);
  const handleLogout = () => {
    closeUserMenu();
    dispatch(logout());
    dispatch(clearOrders());
    history.push("/");
  };

  const links = (
    <>
      <Box className="hover-line">
        <NavLink exact to="/" activeClassName="underline" onClick={() => setDrawer(false)}>
          Home
        </NavLink>
      </Box>
      <Box className="hover-line">
        <NavLink to="/products" activeClassName="underline" onClick={() => setDrawer(false)}>
          Products
        </NavLink>
      </Box>
      {member ? (
        <Box className="hover-line">
          <NavLink to="/orders" activeClassName="underline" onClick={() => setDrawer(false)}>
            Orders
          </NavLink>
        </Box>
      ) : null}
      {member ? (
        <Box className="hover-line">
          <NavLink to="/member-page" activeClassName="underline" onClick={() => setDrawer(false)}>
            My Page
          </NavLink>
        </Box>
      ) : null}
      <Box className="hover-line">
        <NavLink to="/help" activeClassName="underline" onClick={() => setDrawer(false)}>
          Help
        </NavLink>
      </Box>
    </>
  );

  return (
    <Stack className="menu" direction="row">
      <Brand />
      <Stack className="links" direction="row">
        <Stack className="links-desktop" direction="row">{links}</Stack>
        <Basket onLogin={onLogin} />
        {!member ? (
          <Button variant="contained" color="secondary" className="login-button" onClick={onLogin}>
            Login
          </Button>
        ) : (
          <button className="user-avatar" onClick={openUserMenu} aria-haspopup="true">
            {member.image ? <img src={member.image} alt="" /> : initials(member.nick)}
          </button>
        )}
        <IconButton className="burger" onClick={() => setDrawer(true)} aria-label="Open menu">
          <MenuIcon />
        </IconButton>
      </Stack>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={closeUserMenu}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        PaperProps={{ className: "user-menu" }}
      >
        <MenuItem
          onClick={() => {
            closeUserMenu();
            history.push("/member-page");
          }}
        >
          <PersonOutlineIcon fontSize="small" /> My Page
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <LogoutIcon fontSize="small" /> Logout
        </MenuItem>
      </Menu>

      {/* Telefon uchun menyu / mobile menu */}
      <Drawer anchor="right" open={drawer} onClose={() => setDrawer(false)}>
        <Stack className="drawer-links">
          {links}
          {!member ? (
            <Button
              variant="contained"
              color="secondary"
              onClick={() => {
                setDrawer(false);
                onLogin();
              }}
            >
              Login
            </Button>
          ) : null}
        </Stack>
      </Drawer>
    </Stack>
  );
}
