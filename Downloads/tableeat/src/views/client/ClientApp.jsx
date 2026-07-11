import { useState } from "react";
import { CartProvider, useCart } from "../../context/CartContext";
import { useOrders } from "../../context/OrderContext";
import SiteHeader from "../../components/SiteHeader";
import WelcomeScreen from "./WelcomeScreen";
import OrderTypeScreen from "./OrderTypeScreen";
import TableNumberScreen from "./TableNumberScreen";
import MenuScreen from "./MenuScreen";
import PaymentScreen from "./PaymentScreen";
import CardProcessingScreen from "./CardProcessingScreen";
import SuccessScreen from "./SuccessScreen";

export default function ClientApp() {
  return (
    <CartProvider>
      <ClientFlow />
    </CartProvider>
  );
}

function ClientFlow() {
  const [screen, setScreen] = useState("welcome");
  const [lastOrder, setLastOrder] = useState(null);
  const { cart, mode, setMode, tableNumber, setTableNumber, clearCart } = useCart();
  const { sendOrder } = useOrders();

  function handleChooseMode(m) {
    setMode(m);
    setScreen(m === "sur_place" ? "table" : "menu");
  }

  function handleValidateTable(num) {
    setTableNumber(num);
    setScreen("menu");
  }

  function handlePaymentChoice(choice) {
    if (choice === "card") {
      setScreen("processing");
      setTimeout(() => finalizeOrder("Payé par carte"), 1600);
    } else {
      finalizeOrder("À régler au comptoir");
    }
  }

  function finalizeOrder(paymentLabel) {
    const orderNum = sendOrder({
      mode,
      tableNumber,
      paymentLabel,
      items: cart.map((l) => ({
        name: l.name,
        qty: l.qty,
        cuisson: l.cuisson,
        supplements: l.supplements,
        removals: l.removals,
      })),
    });
    setLastOrder({ orderNum, paymentLabel });
    setScreen("success");
  }

  function handleDone() {
    clearCart();
    setScreen("welcome");
  }

  return (
    <div className="min-h-screen bg-brand-cream">
      <SiteHeader mode={mode} tableNumber={tableNumber} />

      {screen === "welcome" && <WelcomeScreen onStart={() => setScreen("ordertype")} />}
      {screen === "ordertype" && <OrderTypeScreen onChoose={handleChooseMode} />}
      {screen === "table" && <TableNumberScreen onValidate={handleValidateTable} />}
      {screen === "menu" && <MenuScreen onCheckout={() => setScreen("payment")} />}
      {screen === "payment" && <PaymentScreen onChoose={handlePaymentChoice} />}
      {screen === "processing" && <CardProcessingScreen />}
      {screen === "success" && lastOrder && (
        <SuccessScreen orderNum={lastOrder.orderNum} paymentLabel={lastOrder.paymentLabel} onDone={handleDone} />
      )}
    </div>
  );
}
