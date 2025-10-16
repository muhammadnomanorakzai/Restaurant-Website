import React, {
  createContext,
  useContext,
  useReducer,
  useState,
  useEffect,
} from "react";
import { AuthContext } from "./UserContext/UserContext";

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      const existingItem = state.items.find(
        (item) =>
          item.id === action.payload.id && item.size === action.payload.size
      );
      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id && item.size === action.payload.size
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, action.payload],
      };

    case "REMOVE_FROM_CART":
      return {
        ...state,
        items: state.items.filter(
          (item) =>
            !(
              item.id === action.payload.id && item.size === action.payload.size
            )
        ),
      };

    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id && item.size === action.payload.size
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
      };

    case "LOAD_USER_CART":
      return {
        ...state,
        items: action.payload || [],
      };

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [currentUserId, setCurrentUserId] = useState(null);

  // Get auth state to detect user changes
  const { state: authState } = useContext(AuthContext);

  const showCartToast = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Handle user authentication changes
  useEffect(() => {
    if (authState.currentUser) {
      // User logged in
      const userEmail = authState.currentUser.email;

      // Check if this is a different user
      if (currentUserId !== userEmail) {
        // Different user - load their specific cart
        const userCart = localStorage.getItem(`user_cart_${userEmail}`);

        if (userCart) {
          // Load existing user's cart
          dispatch({
            type: "LOAD_USER_CART",
            payload: JSON.parse(userCart),
          });
        } else {
          // New user or first time - start with empty cart
          dispatch({
            type: "LOAD_USER_CART",
            payload: [],
          });
        }

        setCurrentUserId(userEmail);
      }
      // Same user - no action needed, cart remains the same
    } else {
      // User logged out - reset current user ID
      setCurrentUserId(null);
      // Don't clear cart state immediately to avoid flash
    }
  }, [authState.currentUser, currentUserId]);

  // Auto-save cart to user's specific storage
  useEffect(() => {
    if (
      authState.currentUser &&
      currentUserId === authState.currentUser.email
    ) {
      // Only save if we have a logged-in user and it's the current cart owner
      localStorage.setItem(
        `user_cart_${authState.currentUser.email}`,
        JSON.stringify(state.items)
      );
    }
  }, [state.items, authState.currentUser, currentUserId]);

  const addToCart = (product, quantity, size, totalPrice) => {
    // Only allow adding to cart if user is logged in
    if (!authState.currentUser) {
      showCartToast("Please login to add items to your cart!");
      return;
    }

    // Ensure we're only modifying the current user's cart
    if (authState.currentUser.email !== currentUserId) {
      showCartToast("Please refresh the page to continue shopping.");
      return;
    }

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        id: product.id,
        name: product.name,
        price: parseFloat(product.price.replace("$", "")),
        image: product.image,
        quantity,
        size,
        totalPrice,
      },
    });
    showCartToast(`${product.name} added to your cart!`);
  };

  const removeFromCart = (id, size) => {
    if (
      !authState.currentUser ||
      authState.currentUser.email !== currentUserId
    ) {
      return; // Don't allow modifications if not the cart owner
    }
    dispatch({ type: "REMOVE_FROM_CART", payload: { id, size } });
  };

  const updateQuantity = (id, size, quantity) => {
    if (
      !authState.currentUser ||
      authState.currentUser.email !== currentUserId
    ) {
      return; // Don't allow modifications if not the cart owner
    }
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, size, quantity } });
  };

  const clearCart = () => {
    if (
      !authState.currentUser ||
      authState.currentUser.email !== currentUserId
    ) {
      return; // Don't allow modifications if not the cart owner
    }
    dispatch({ type: "CLEAR_CART" });

    // Also remove from user's specific storage
    if (authState.currentUser) {
      localStorage.removeItem(`user_cart_${authState.currentUser.email}`);
    }
  };

  const getCartTotal = () => {
    return state.items.reduce(
      (total, item) => total + item.totalPrice * item.quantity,
      0
    );
  };

  const getCartItemsCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const getDiscount = () => {
    const total = getCartTotal();
    if (total > 50) return total * 0.1;
    if (total > 25) return total * 0.05;
    return 0;
  };

  const getFinalTotal = () => {
    return getCartTotal() - getDiscount();
  };

  // Helper to check if current user owns the cart
  const isCartOwner = () => {
    return (
      authState.currentUser && authState.currentUser.email === currentUserId
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart: state,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartItemsCount,
        getDiscount,
        getFinalTotal,
        showToast,
        toastMessage,
        showCartToast,
        isUserLoggedIn: !!authState.currentUser,
        isCartOwner: isCartOwner(),
      }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
