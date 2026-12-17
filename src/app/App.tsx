import { useEffect, useState } from "react";
import { Route, Switch, useLocation } from "react-router-dom";
import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productsPage";
import OrdersPage from "./screens/ordersPage";
import UserPage from "./screens/userPage";
import HelpPage from "./screens/helpPage";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
import AuthModal from "./components/auth/AuthModal";
import useReveal from "../lib/useReveal";
import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";

function App() {
  const location = useLocation();
  const [loginOpen, setLoginOpen] = useState(false); // login oynasi / login dialog
  useReveal();

  // Yangi sahifa tepadan ochiladi / each new page opens at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  /** HANDLERS **/
  const openLogin = () => setLoginOpen(true);
  const closeLogin = () => setLoginOpen(false);

  return (
    <>
      {location.pathname === "/" ? (
        <HomeNavbar onLogin={openLogin} />
      ) : (
        <OtherNavbar onLogin={openLogin} />
      )}
      {/* key: sahifa almashganda animatsiya qayta ishlaydi / replays the entry animation */}
      <main key={location.pathname.split("/")[1]} className="page-enter">
        <Switch>
          <Route path="/products">
            <ProductsPage />
          </Route>
          <Route path="/orders">
            <OrdersPage onLogin={openLogin} />
          </Route>
          <Route path="/member-page">
            <UserPage onLogin={openLogin} />
          </Route>
          <Route path="/help">
            <HelpPage />
          </Route>
          <Route path="/">
            <HomePage />
          </Route>
        </Switch>
      </main>
      <Footer />
      <AuthModal open={loginOpen} onClose={closeLogin} />
    </>
  );
}

export default App;
