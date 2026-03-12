import React, { createContext, useContext, useState, useMemo } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState([]);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);

  // =============================
  // ADD TO CART
  // =============================
  const addToCart = (product) => {
    let isNew = false;

    setCartItem((prev) => {
      const existing = prev.find(item => item.id === product.id);

      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      isNew = true;
      return [...prev, { ...product, quantity: 1 }];
    });

    if (isNew) {
      toast.success("Product Is Added To Cart!");
    } else {
      toast.success("Product Quantity Increased!");
    }
  };

  // =============================
  // REMOVE
  // =============================
  const removeFromCart = (id) => {
    setCartItem(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItem([]);
    setDiscount(0);
    setPromoCode("");
  };

  // =============================
  // UPDATE QUANTITY
  // =============================
  const updateQuantity = (productId, action) => {
    setCartItem(prev =>
      prev
        .map(item => {
          if (item.id === productId) {
            let newUnit = item.quantity;

            if (action === "increase") newUnit += 1;
            if (action === "decrease") newUnit -= 1;

            return newUnit > 0
              ? { ...item, quantity: newUnit }
              : null;
          }
          return item;
        })
        .filter(item => item !== null)
    );
  };

  const deleteItem = (productId) => {
    setCartItem(prev => prev.filter(item => item.id !== productId));
    toast.success("Product Deleted!");
  };

  // =============================
  // TOTAL CALCULATIONS
  // =============================

  const itemsTotal = useMemo(() => {
    return cartItem.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  }, [cartItem]);

  const deliveryCharge = itemsTotal > 2000 ? 0 : 25;
  const handlingCharge = 5;

  const grandTotal = itemsTotal + deliveryCharge + handlingCharge - discount;

  // =============================
  // APPLY PROMO
  // =============================

  const applyPromo = () => {
    if (promoCode === "SALE10") {
      const discountValue = itemsTotal * 0.1;
      setDiscount(discountValue);
      toast.success("Promo Code Applied! 10% Discount");
    } else {
      setDiscount(0);
      toast.error("Invalid Promo Code");
    }
  };

  // =============================
  // CHECKOUT
  // =============================

  const checkout = () => {
    if (cartItem.length === 0) {
      toast.error("Cart Is Empty!");
      return;
    }

    toast.success("Order Placed Successfully!");
    clearCart();
  };

  return (
    <CartContext.Provider
      value={{
        cartItem,
        addToCart,
        removeFromCart,
        clearCart,
        updateQuantity,
        deleteItem,
        itemsTotal,
        deliveryCharge,
        handlingCharge,
        grandTotal,
        promoCode,
        setPromoCode,
        applyPromo,
        checkout,
        discount,
        
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
