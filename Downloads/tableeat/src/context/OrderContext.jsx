import { createContext, useContext, useEffect, useRef, useState } from "react";

// BroadcastChannel permet de synchroniser la tablette client et l'écran cuisine
// même s'ils sont ouverts dans deux onglets/fenêtres différents du même navigateur.
// En production, cette couche sera remplacée par un vrai backend (WebSocket / API),
// mais la logique de state ci-dessous (addTicket / markReady) restera identique.
const CHANNEL_NAME = "tableeat-orders";

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [tickets, setTickets] = useState([]);
  const [orderCounter, setOrderCounter] = useState(124);
  const channelRef = useRef(null);

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channelRef.current = channel;

    channel.onmessage = (event) => {
      const { type, payload } = event.data;
      if (type === "NEW_TICKET") {
        setTickets((prev) => (prev.some((t) => t.orderNum === payload.orderNum) ? prev : [...prev, payload]));
      }
      if (type === "TICKET_READY") {
        setTickets((prev) => prev.filter((t) => t.orderNum !== payload.orderNum));
      }
    };

    return () => channel.close();
  }, []);

  function sendOrder({ mode, tableNumber, paymentLabel, items }) {
    const orderNum = orderCounter;
    setOrderCounter((n) => n + 1);

    const ticket = {
      orderNum,
      mode,
      tableNumber,
      paymentLabel,
      items,
      createdAt: Date.now(),
    };

    setTickets((prev) => [...prev, ticket]);
    channelRef.current?.postMessage({ type: "NEW_TICKET", payload: ticket });

    return orderNum;
  }

  function markReady(orderNum) {
    setTickets((prev) => prev.filter((t) => t.orderNum !== orderNum));
    channelRef.current?.postMessage({ type: "TICKET_READY", payload: { orderNum } });
  }

  return (
    <OrderContext.Provider value={{ tickets, sendOrder, markReady }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrders doit être utilisé dans un OrderProvider");
  return ctx;
}
