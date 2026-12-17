import { useState, MouseEvent } from "react";
import { Box, Button, Drawer, IconButton, Menu, MenuItem, Stack } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import TranslateIcon from "@mui/icons-material/Translate";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import { NavLink, useHistory } from "react-router-dom";
import Basket from "./Basket";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { logout } from "../../slices/memberSlice";
import { clearOrders } from "../../slices/orderSlice";
import { initials } from "../../../lib/format";
import { setLang, toggleTheme } from "../../slices/uiSlice";
import { LANGS, LANG_LABEL, LANG_NAME } from "../../../lib/i18n";
import { useI18n } from "../../../lib/i18n";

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
  const { t, lang } = useI18n();
  const member = useAppSelector((s) => s.member.member);
  const dispatch = useAppDispatch();
  const history = useHistory();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [drawer, setDrawer] = useState(false);
  const [langEl, setLangEl] = useState<null | HTMLElement>(null);
  const theme = useAppSelector((s) => s.ui.theme);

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
          {t("nav.home")}
        </NavLink>
      </Box>
      <Box className="hover-line">
        <NavLink to="/products" activeClassName="underline" onClick={() => setDrawer(false)}>
          {t("nav.products")}
        </NavLink>
      </Box>
      {member ? (
        <Box className="hover-line">
          <NavLink to="/orders" activeClassName="underline" onClick={() => setDrawer(false)}>
            {t("nav.orders")}
          </NavLink>
        </Box>
      ) : null}
      {member ? (
        <Box className="hover-line">
          <NavLink to="/member-page" activeClassName="underline" onClick={() => setDrawer(false)}>
            {t("nav.myPage")}
          </NavLink>
        </Box>
      ) : null}
      <Box className="hover-line">
        <NavLink to="/help" activeClassName="underline" onClick={() => setDrawer(false)}>
          {t("nav.help")}
        </NavLink>
      </Box>
    </>
  );

  return (
    <Stack className="menu" direction="row">
      <Brand />
      <Stack className="links" direction="row">
        <Stack className="links-desktop" direction="row">{links}</Stack>
        {/* Til tanlash / language picker */}
        <Button
          className="lang-button"
          onClick={(e) => setLangEl(e.currentTarget)}
          startIcon={<TranslateIcon sx={{ fontSize: 18 }} />}
          aria-label={t("nav.language")}
        >
          {LANG_LABEL[lang]}
        </Button>
        {/* Tungi / kunduzgi rejim / dark or light mode */}
        <IconButton
          className="theme-button"
          onClick={() => dispatch(toggleTheme())}
          aria-label={theme === "dark" ? t("nav.themeLight") : t("nav.themeDark")}
          title={theme === "dark" ? t("nav.themeLight") : t("nav.themeDark")}
        >
          {theme === "dark" ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
        </IconButton>
        <Basket onLogin={onLogin} />
        {!member ? (
          <Button variant="contained" color="secondary" className="login-button" onClick={onLogin}>
            {t("nav.login")}
          </Button>
        ) : (
          <button className="user-avatar" onClick={openUserMenu} aria-haspopup="true">
            {member.image ? <img src={member.image} alt="" /> : initials(member.nick)}
          </button>
        )}
        <IconButton className="burger" onClick={() => setDrawer(true)} aria-label={t("nav.menu")}>
          <MenuIcon />
        </IconButton>
      </Stack>

      <Menu
        anchorEl={langEl}
        open={Boolean(langEl)}
        onClose={() => setLangEl(null)}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        PaperProps={{ className: "user-menu" }}
      >
        {LANGS.map((l) => (
          <MenuItem
            key={l}
            selected={l === lang}
            onClick={() => {
              dispatch(setLang(l));
              setLangEl(null);
            }}
          >
            <span className="lang-code">{LANG_LABEL[l]}</span> {LANG_NAME[l]}
          </MenuItem>
        ))}
      </Menu>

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
          <PersonOutlineIcon fontSize="small" /> {t("nav.myPage")}
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <LogoutIcon fontSize="small" /> {t("nav.logout")}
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
              {t("nav.login")}
            </Button>
          ) : null}
        </Stack>
      </Drawer>
    </Stack>
  );
}
