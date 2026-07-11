import { Routes, Route, Link, useLocation } from "react-router-dom";
import { OrderProvider } from "./context/OrderContext";
import ClientApp from "./views/client/ClientApp";
import KitchenScreen from "./views/kitchen/KitchenScreen";

export default function App() {
  return (
    <OrderProvider>
      <DemoSwitcher />
      <Routes>
        <Route path="/" element={<ClientApp />} />
        <Route path="/kitchen" element={<KitchenScreen />} />
      </Routes>
    </OrderProvider>
  );
}

// Barre de démo pour basculer entre le site client et l'écran cuisine.
// À retirer en production : chaque appareil charge directement sa propre route.
function DemoSwitcher() {
  const location = useLocation();
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex gap-1 bg-brand-dark/95 backdrop-blur rounded-full p-1 shadow-lg">
      <Link
        to="/"
        className={`text-xs font-semibold px-4 py-2 rounded-full transition-colors ${
          location.pathname === "/" ? "bg-white text-brand-dark" : "text-white/60"
        }`}
      >
        Site client
      </Link>
      <Link
        to="/kitchen"
        className={`text-xs font-semibold px-4 py-2 rounded-full transition-colors ${
          location.pathname === "/kitchen" ? "bg-white text-brand-dark" : "text-white/60"
        }`}
      >
        Écran cuisine
      </Link>
    </div>
  );
}
