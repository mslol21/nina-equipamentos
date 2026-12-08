"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

export interface QuoteItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  quantity: number;
  imageUrl?: string | null;
}

interface QuoteContextValue {
  items: QuoteItem[];
  notes: string;
  totalCount: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: Omit<QuoteItem, "quantity">, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  setNotes: (notes: string) => void;
  clearQuote: () => void;
}

const STORAGE_KEY = "nina_quote_list_v1";

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [notes, setNotesState] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { items?: QuoteItem[]; notes?: string };
        if (Array.isArray(parsed.items)) {
          setItems(
            parsed.items.filter(
              (it) =>
                typeof it.id === "string" &&
                typeof it.name === "string" &&
                typeof it.quantity === "number" &&
                it.quantity > 0
            )
          );
        }
        if (typeof parsed.notes === "string") {
          setNotesState(parsed.notes.slice(0, 400));
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, notes }));
    } catch {
      // ignore storage errors
    }
  }, [items, notes, hydrated]);

  const addItem = useCallback((item: Omit<QuoteItem, "quantity">, quantity = 1) => {
    const safeQty = Math.max(1, Math.min(99, Math.floor(quantity)));
    setItems((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: Math.min(99, p.quantity + safeQty) } : p
        );
      }
      return [...prev, { ...item, quantity: safeQty }];
    });
    trackEvent("add_to_quote", {
      product_id: item.id,
      product_name: item.name,
      category: item.category,
      quote_type: "catalog_list",
    });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => {
        const removed = prev.find((p) => p.id === id);
        if (removed) {
          trackEvent("remove_from_quote", {
            product_id: removed.id,
            product_name: removed.name,
            category: removed.category,
          });
        }
        return prev.filter((p) => p.id !== id);
      });
      return;
    }
    const clamped = Math.min(99, Math.floor(quantity));
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, quantity: clamped } : p)));
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => {
      const removed = prev.find((p) => p.id === id);
      if (removed) {
        trackEvent("remove_from_quote", {
          product_id: removed.id,
          product_name: removed.name,
          category: removed.category,
        });
      }
      return prev.filter((p) => p.id !== id);
    });
  }, []);

  const setNotes = useCallback((value: string) => {
    setNotesState(value.slice(0, 400));
  }, []);

  const clearQuote = useCallback(() => {
    setItems([]);
    setNotesState("");
  }, []);

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <QuoteContext.Provider
      value={{
        items,
        notes,
        totalCount,
        isOpen,
        setIsOpen,
        addItem,
        updateQuantity,
        removeItem,
        setNotes,
        clearQuote,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuote deve ser usado dentro de QuoteProvider");
  }
  return ctx;
}
