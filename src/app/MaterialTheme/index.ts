import { createTheme } from "@mui/material/styles";
import { common } from "@mui/material/colors";
import shadow from "./shadow";
import typography from "./typography";

/**
 * LIGHT THEME (DEFAULT)
 * Burak ranglari asosida: to'q kulrang + iliq oltin, fon oq.
 * Based on Burak's colours: dark grey + warm gold, white background.
 */
const INK = "#232323";
const GOLD = "#c9a26b";

// Tungi rejim ranglari / dark mode colours
const NIGHT = "#121212";
const NIGHT_PAPER = "#1c1b19";
const MOON = "#eeeae3";

const makeOptions = (mode: "light" | "dark") => ({
  palette: {
    mode,
    background: {
      default: mode === "dark" ? NIGHT : common.white,
      paper: mode === "dark" ? NIGHT_PAPER : common.white,
    },
    // Asosiy tugma: kunduzi to'q, tunda och / main button: dark by day, light at night
    primary: {
      contrastText: mode === "dark" ? "#1a1917" : "#f1e3c8",
      main: mode === "dark" ? MOON : INK,
    },
    secondary: {
      contrastText: INK,
      main: GOLD,
    },
    text: {
      primary: mode === "dark" ? MOON : INK,
      secondary: mode === "dark" ? "#c9b48f" : "#8a7350",
    },
    divider: mode === "dark" ? "#2e2c28" : "#ebe6de",
  },
  shape: { borderRadius: 10 },
  components: {
    MuiContainer: {
      styleOverrides: {
        root: {
          height: "100%",
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: { height: "100%" },
        body: { height: "100%", minHeight: "100%" },
      },
    },
    // Tugmalar: yumshoq ko'tarilish / buttons: soft lift on hover
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          fontFamily: "Poppins, sans-serif",
          fontWeight: 600,
          letterSpacing: "0.04em",
          borderRadius: 10,
          padding: "10px 22px",
          transition:
            "transform .25s cubic-bezier(.2,.7,.2,1), box-shadow .25s ease, background-color .25s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow:
              mode === "dark"
                ? "0 10px 22px -12px rgba(0,0,0,.9)"
                : "0 10px 22px -12px rgba(35,35,35,.55)",
          },
          "&:active": { transform: "translateY(0)" },
        },
      },
    },
  },
  shadow,
  typography: { ...typography, fontFamily: "Poppins, sans-serif" },
});

// Rejimga qarab mavzu yaratish / build the theme for a mode
export function makeTheme(mode: "light" | "dark") {
  // @ts-ignore (shadow maydoni MUI turida yo'q / "shadow" is not in MUI types)
  let theme = createTheme(makeOptions(mode));
  theme = createTheme(theme, {
  components: {
    MuiContainer: {
      styleOverrides: {
        maxWidthLg: {
          [theme.breakpoints.up("lg")]: {
            maxWidth: "1300px",
          },
        },
      },
    },
  },
  });
  return theme;
}

export default makeTheme("light");
