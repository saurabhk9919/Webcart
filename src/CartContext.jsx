import React, { createContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem("cart");
            return savedCart ? JSON.parse(savedCart) : [];
        } catch {
            return [];
        }
    });

    // it will update local storage whenever cart changes
    // synchronize cart state with local storage when cart changes
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (item, quantity = 1) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((ci) => ci.id === item.id);
            if (existingItem) {
                // if item already in cart, update quantity
                return prevCart.map((ci) =>
                    ci.id === item.id ? { ...ci, quantity: ci.quantity + quantity } : ci
                );
            } else {
                // if item not in cart, add new item
                return [...prevCart, { ...item, quantity }];
            }
        });
    };

    const removeFromCart = (itemId) => {
        setCart((prevCart) =>
            prevCart.filter((ci) => ci.id !== itemId)
        );
    };

    // update item quantity
    const updateQuantity = (itemId, newQuantity) => {
        if (newQuantity <= 0) return;
        setCart((prevCart) =>
            prevCart.map((ci) =>
                ci.id === itemId ? { ...ci, quantity: newQuantity } : ci
            )
        );
    };

    // clear 
    const clearCart = () => {
        setCart([]);
    };

    const getCartTotal = () =>
        cart.reduce((total, ci) =>
            total + ci.price * ci.quantity, 0
        );

    const cartCount = cart.reduce((count, ci) => count + ci.quantity, 0);

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getCartTotal,
            cartCount
        }}>
            {children}
        </CartContext.Provider>
    );
};
//creating custom hook
export const useCart = () => {
    const context = React.useContext(CartContext);
    if(!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
