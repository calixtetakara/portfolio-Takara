import { createContext, useContext, useMemo, useState } from "react";
import { SUPPLEMENTS, REMOVALS } from "../data/menuData";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [mode, setMode] = useState(null); // "sur_place" | "emporter"
  const [tableNumber, setTableNumber] = useState(null);

  function computeUnitPrice(item, selection) {
    let total = item.price;
    selection.supplements.forEach((id) => {
      const s = SUPPLEMENTS.find((s) => s.id === id);
      if (s) total += s.price;
    });
    return total;
  }

  function addToCart(item, selection = { cuisson: null, supplements: [], removals: [] }) {
    const unitPrice = computeUnitPrice(item, selection);
    setCart((prev) => [
      ...prev,
      {
        lineId: `${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        itemId: item.id,
        name: item.name,
        image: item.image,
        unitPrice,
        qty: 1,
        cuisson: selection.cuisson,
        supplements: selection.supplements.map((id) => SUPPLEMENTS.find((s) => s.id === id)?.name).filter(Boolean),
        removals: selection.removals.map((id) => REMOVALS.find((r) => r.id === id)?.name).filter(Boolean),
      },
    ]);
  }

  function updateQty(lineId, delta) {
    setCart((prev) =>
      prev
        .map((line) => (line.lineId === lineId ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0)
    );
  }

  function removeLine(lineId) {
    setCart((prev) => prev.filter((line) => line.lineId !== lineId));
  }

  function clearCart() {
    setCart([]);
    setMode(null);
    setTableNumber(null);
  }

  const totalCount = useMemo(() => cart.reduce((a, l) => a + l.qty, 0), [cart]);
  const totalPrice = useMemo(() => cart.reduce((a, l) => a + l.qty * l.unitPrice, 0), [cart]);

  const value = {
    cart,
    mode,
    setMode,
    tableNumber,
    setTableNumber,
    addToCart,
    updateQty,
    removeLine,
    clearCart,
    totalCount,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans un CartProvider");
  return ctx;
}
