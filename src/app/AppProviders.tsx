import { ReactNode, useEffect, useMemo } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { makeTheme } from "./MaterialTheme";
import { useAppSelector } from "./hooks";

// Redux'dagi rejim va tilni MUI va <html> ga ulaydi
// Connects the theme and language from Redux to MUI and <html>
export default function AppProviders({ children }: { children: ReactNode }) {
  const mode = useAppSelector((s) => s.ui.theme);
  const lang = useAppSelector((s) => s.ui.lang);
  const theme = useMemo(() => makeTheme(mode), [mode]);

  useEffect(() => {
    document.documentElement.dataset.theme = mode; // CSS: [data-theme="dark"]
    document.documentElement.lang = lang;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "dark" ? "#121212" : "#ffffff");
  }, [mode, lang]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
