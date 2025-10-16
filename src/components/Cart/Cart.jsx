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
        <section className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-xl p-12">
              <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FontAwesomeIcon
                  icon={faSignInAlt}
                  className="text-orange-500 text-3xl"
                />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Please Login to View Your Cart
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                Your cart is private and only accessible when you're logged in
                to your account.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/login"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center justify-center gap-3">
                  <FontAwesomeIcon icon={faSignInAlt} />
                  Login to Your Account
                </Link>
                <Link
                  to="/menu"
                  className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center gap-3">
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
        <section className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-xl p-12">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FontAwesomeIcon
                  icon={faShoppingBag}
                  className="text-blue-500 text-3xl"
                />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Loading Your Cart...
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                Please wait while we load your personal cart items.
              </p>
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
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
        <section className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-xl p-12">
              <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FontAwesomeIcon
                  icon={faShoppingBag}
                  className="text-orange-500 text-3xl"
                />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Your Cart is Empty
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                Looks like you haven't added any items to your cart yet.
              </p>
              <Link
                to="/menu"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center justify-center gap-3">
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
      <section className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-12 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                Your Shopping Cart
              </h1>
              <p className="text-gray-600 mt-2">
                {getCartItemsCount()} items in your personal cart
              </p>
            </div>
            <button
              onClick={clearCart}
              className="text-red-500 hover:text-red-600 font-semibold flex items-center gap-2 transition-colors duration-300">
              <FontAwesomeIcon icon={faTrash} />
              Clear Cart
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cart.items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                  <div className="flex gap-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-2xl"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-800">
                            {item.name}
                          </h3>
                          <p className="text-gray-600 mt-1">
                            Size: {item.size}
                          </p>
                          <p className="text-orange-500 font-bold text-lg mt-2">
                            ${(item.totalPrice * item.quantity).toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id, item.size)}
                          className="text-red-500 hover:text-red-600 p-2 transition-colors duration-300">
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </div>

                      <div className="flex items-center gap-4 mt-4">
                        <div className="flex items-center gap-3 bg-gray-100 rounded-2xl px-4 py-2">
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
                        <div className="text-gray-600">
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
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                  Order Summary
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold">
                      ${getCartTotal().toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Discount</span>
                    <span className="text-green-500 font-semibold">
                      -${getDiscount().toFixed(2)}
                    </span>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-orange-500">
                        ${getFinalTotal().toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mt-6 cart-width">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo code"
                      className="flex-1 border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors duration-300"
                    />
                    <button className="bg-gray-800 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-gray-900 transition-colors duration-300">
                      Apply
                    </button>
                  </div>
                </div>

                {/* Checkout Button */}
                <button className="w-full cart-width bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg mt-6 flex items-center justify-center gap-3">
                  <FontAwesomeIcon icon={faCreditCard} />
                  Proceed to Checkout
                </button>

                <Link
                  to="/menu"
                  className="w-full cart-width border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 text-center mt-4 flex items-center justify-center gap-3">
                  <FontAwesomeIcon icon={faArrowLeft} />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          {/* Security Notice */}
          {/* <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <FontAwesomeIcon
                  icon={faShoppingBag}
                  className="text-blue-500"
                />
              </div>
             
            </div>
          </div> */}
        </div>
      </section>
      <Footer />
    </>
  );
}
