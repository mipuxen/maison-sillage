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

const light = {
  palette: {
    type: "light",
    background: {
      default: common.white,
      paper: common.white,
    },
    primary: {
      contrastText: "#f1e3c8",
      main: INK,
    },
    secondary: {
      contrastText: INK,
      main: GOLD,
    },
    text: {
      primary: INK,
      secondary: "#8a7350",
      dark: common.black,
    },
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
        body: { background: common.white, height: "100%", minHeight: "100%" },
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
            boxShadow: "0 10px 22px -12px rgba(35,35,35,.55)",
          },
          "&:active": { transform: "translateY(0)" },
        },
      },
    },
  },
  shadow,
  typography: { ...typography, fontFamily: "Poppins, sans-serif" },
};

// A custom theme for this app
let theme = createTheme(light);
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

export default theme;
