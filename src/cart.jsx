import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "./catalog.js";

const KEY = "mo-cart-v2";

function read() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!raw || raw.v !== 2 || !Array.isArray(raw.items)) return [];
    // بنسيب في السلة الهوية والاختيار بس، والسعر بيتقرأ من الكتالوج وقت العرض
    return raw.items.filter((it) => getProduct(it.slug));
  } catch {
    return [];
  }
}

const CartCtx = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(read);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 2, items }));
    } catch {
      /* التخزين مقفول في بعض المتصفحات، السلة تفضل شغالة في الصفحة */
    }
  }, [items]);

  const api = useMemo(() => {
    const add = (slug, colour, size, qty = 1) => {
      setItems((prev) => {
        const i = prev.findIndex(
          (it) => it.slug === slug && it.colour === colour && it.size === size
        );
        if (i > -1) {
          const next = [...prev];
          next[i] = { ...next[i], qty: Math.min(20, next[i].qty + qty) };
          return next;
        }
        return [...prev, { slug, colour, size, qty }];
      });
    };
    const remove = (slug, colour, size) =>
      setItems((prev) =>
        prev.filter(
          (it) => !(it.slug === slug && it.colour === colour && it.size === size)
        )
      );
    const setQty = (slug, colour, size, qty) =>
      setItems((prev) =>
        prev
          .map((it) =>
            it.slug === slug && it.colour === colour && it.size === size
              ? { ...it, qty: Math.max(1, Math.min(20, qty)) }
              : it
          )
          .filter((it) => it.qty > 0)
      );
    const clear = () => setItems([]);

    const lines = items.map((it) => {
      const product = getProduct(it.slug);
      const colour = product.colours.find((c) => c.id === it.colour) || product.colours[0];
      return { ...it, product, colour };
    });

    return {
      items,
      lines,
      add,
      remove,
      setQty,
      clear,
      count: items.reduce((n, it) => n + it.qty, 0),
    };
  }, [items]);

  return <CartCtx.Provider value={api}>{children}</CartCtx.Provider>;
}

export const useCart = () => useContext(CartCtx);
