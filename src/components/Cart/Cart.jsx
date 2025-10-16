import React from "react";
import "./Cart.css";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faMinus,
  faTrash,
  faArrowLeft,
  faShoppingBag,
  faCreditCard,
  faSignInAlt,
} from "@fortawesome/free-solid-svg-icons";
import { useCart } from "../../Context/CartContext";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getDiscount,
    getFinalTotal,
    getCartItemsCount,
    isUserLoggedIn,
    isCartOwner,
  } = useCart();

  const handleQuantityChange = (id, size, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(id, size, newQuantity);
  };

  // User is not logged in
  if (!isUserLoggedIn) {
    return (
      <>
        <Header />
        <section className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-12 sm:py-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 md:p-12">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <FontAwesomeIcon
                  icon={faSignInAlt}
                  className="text-orange-500 text-2xl sm:text-3xl"
                />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
                Please Login to View Your Cart
              </h2>
              <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg">
                Your cart is private and only accessible when you're logged in
                to your account.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link
                  to="/login"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-2xl font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center justify-center gap-2 sm:gap-3">
                  <FontAwesomeIcon icon={faSignInAlt} />
                  Login to Your Account
                </Link>
                <Link
                  to="/menu"
                  className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-3 sm:px-8 sm:py-4 rounded-2xl font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center gap-2 sm:gap-3">
                  <FontAwesomeIcon icon={faShoppingBag} />
                  Browse Menu
                </Link>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  // User is logged in but cart is still loading/transitioning
  if (!isCartOwner) {
    return (
      <>
        <Header />
        <section className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-12 sm:py-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 md:p-12">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <FontAwesomeIcon
                  icon={faShoppingBag}
                  className="text-blue-500 text-2xl sm:text-3xl"
                />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
                Loading Your Cart...
              </h2>
              <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg">
                Please wait while we load your personal cart items.
              </p>
              <div className="animate-pulse">
                <div className="h-3 sm:h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
                <div className="h-3 sm:h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  // Cart is empty
  if (cart.items.length === 0) {
    return (
      <>
        <Header />
        <section className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-12 sm:py-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 md:p-12">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <FontAwesomeIcon
                  icon={faShoppingBag}
                  className="text-orange-500 text-2xl sm:text-3xl"
                />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
                Your Cart is Empty
              </h2>
              <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg">
                Looks like you haven't added any items to your cart yet.
              </p>
              <Link
                to="/menu"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-2xl font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center justify-center gap-2 sm:gap-3">
                <FontAwesomeIcon icon={faShoppingBag} />
                Start Shopping
              </Link>
            </div>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  // Cart has items - show normal cart
  return (
    <>
      <Header />
      <section className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
            <div className="text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 break-words">
                Your Shopping Cart
              </h1>
              <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">
                {getCartItemsCount()} items in your personal cart
              </p>
            </div>
            <button
              onClick={clearCart}
              className="text-red-500 hover:text-red-600 font-semibold flex items-center justify-center sm:justify-start gap-2 transition-colors duration-300 text-sm sm:text-base">
              <FontAwesomeIcon icon={faTrash} />
              Clear Cart
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              {cart.items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300">
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full sm:w-24 h-48 sm:h-24 object-cover rounded-2xl"
                    />
                    <div className="flex-1 min-w-0 cart-item-content">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-0">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg sm:text-xl font-semibold text-gray-800 break-words cart-item-title">
                            {item.name}
                          </h3>
                          <p className="text-gray-600 mt-1 text-sm sm:text-base">
                            Size: {item.size}
                          </p>
                          <p className="text-orange-500 font-bold text-base sm:text-lg mt-2 sm:mt-2">
                            ${(item.totalPrice * item.quantity).toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id, item.size)}
                          className="text-red-500 hover:text-red-600 p-2 transition-colors duration-300 self-end sm:self-start">
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mt-3 sm:mt-4">
                        <div className="flex items-center justify-between sm:justify-start gap-3 bg-gray-100 rounded-2xl px-4 py-2 w-full sm:w-auto">
                          <button
                            onClick={() =>
                              handleQuantityChange(
                                item.id,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-full transition-colors duration-300">
                            <FontAwesomeIcon
                              icon={faMinus}
                              className="text-gray-600"
                            />
                          </button>
                          <span className="text-lg font-semibold w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              handleQuantityChange(
                                item.id,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-full transition-colors duration-300">
                            <FontAwesomeIcon
                              icon={faPlus}
                              className="text-gray-600"
                            />
                          </button>
                        </div>
                        <div className="text-gray-600 text-center sm:text-left text-sm sm:text-base">
                          ${item.totalPrice.toFixed(2)} each
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 sticky top-4 sm:top-6">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">
                  Order Summary
                </h3>

                <div className="space-y-3 sm:space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">
                      Subtotal
                    </span>
                    <span className="font-semibold text-sm sm:text-base">
                      ${getCartTotal().toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">
                      Discount
                    </span>
                    <span className="text-green-500 font-semibold text-sm sm:text-base">
                      -${getDiscount().toFixed(2)}
                    </span>
                  </div>

                  <div className="border-t pt-3 sm:pt-4">
                    <div className="flex justify-between text-base sm:text-lg font-bold">
                      <span>Total</span>
                      <span className="text-orange-500">
                        ${getFinalTotal().toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mt-4 sm:mt-6 cart-width">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      placeholder="Promo code"
                      className="flex-1 border-2 border-gray-200 rounded-2xl px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:border-orange-500 transition-colors duration-300 text-sm sm:text-base"
                    />
                    <button className="bg-gray-800 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-2xl font-semibold hover:bg-gray-900 transition-colors duration-300 text-sm sm:text-base">
                      Apply
                    </button>
                  </div>
                </div>

                {/* Checkout Button */}
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 sm:py-4 rounded-2xl font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg mt-4 sm:mt-6 flex items-center justify-center gap-2 sm:gap-3">
                  <FontAwesomeIcon icon={faCreditCard} />
                  Proceed to Checkout
                </button>

                <Link
                  to="/menu"
                  className="w-full border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white py-3 sm:py-4 rounded-2xl font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 text-center mt-3 sm:mt-4 flex items-center justify-center gap-2 sm:gap-3">
                  <FontAwesomeIcon icon={faArrowLeft} />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
