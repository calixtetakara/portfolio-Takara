import { useState } from "react";
import { CATEGORIES, MENU_ITEMS } from "../../data/menuData";
import ItemCard from "../../components/ItemCard";
import ProductModal from "../../components/ProductModal";
import CartPanel from "../../components/CartPanel";
import CartDrawer from "../../components/CartDrawer";
import { useCart } from "../../context/CartContext";

export default function MenuScreen({ onCheckout }) {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { addToCart, cart, totalPrice } = useCart();

  const items = MENU_ITEMS.filter((i) => i.category === category);

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-10">
      <div className="grid lg:grid-cols-[1fr_320px] gap-8">
        <div className="min-w-0">
          <div className="sticky top-16 z-20 bg-brand-cream/95 backdrop-blur -mx-1 px-1 py-3 mb-5">
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 text-sm font-semibold px-4 py-2 rounded-full border transition-colors ${
                    cat === category
                      ? "bg-brand-dark text-white border-brand-dark"
                      : "bg-white text-neutral-600 border-black/[0.06] hover:border-brand-orange/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {items.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onSelect={(it) => (it.customizable ? setSelectedItem(it) : addToCart(it))}
              />
            ))}
          </div>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 bg-white border border-black/[0.06] rounded-2xl overflow-hidden max-h-[calc(100vh-7rem)] flex flex-col">
            <CartPanel onCheckout={onCheckout} />
          </div>
        </aside>
      </div>

      {cart.length > 0 && (
        <button
          onClick={() => setDrawerOpen(true)}
          className="lg:hidden fixed bottom-4 left-4 right-4 z-20 bg-brand-dark text-white font-display font-semibold rounded-2xl py-4 flex items-center justify-between px-5 shadow-xl"
        >
          <span>{cart.reduce((a, l) => a + l.qty, 0)} article{cart.reduce((a, l) => a + l.qty, 0) > 1 ? "s" : ""}</span>
          <span>{totalPrice.toLocaleString("fr-FR")} FCFA</span>
        </button>
      )}

      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onCheckout={onCheckout} />

      {selectedItem && <ProductModal item={selectedItem} onClose={() => setSelectedItem(null)} />}
    </section>
  );
}
