import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { menuItems } from "../Menu/MenuSection/MenuSection";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useCart } from "../../Context/CartContext";
import Header from "../Header/Header";
import {
  faStar,
  faUtensils,
  faFire,
  faLeaf,
  faClock,
  faMinus,
  faPlus,
  faShoppingCart,
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";

export default function ProductDetail() {
  const { addToCart, isUserLoggedIn } = useCart();
  const { id } = useParams();
  const product = menuItems.find((item) => item.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("regular");

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center px-6">
        <div className="text-center bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">😞</span>
          </div>
          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Product Not Found!
          </h2>
          <p className="text-gray-600 mb-8">
            Sorry, we couldn't find the product you're looking for.
          </p>
        </div>
      </div>
    );
  }

  const sizeOptions = [
    { value: "small", label: "Small", price: -2 },
    { value: "regular", label: "Regular", price: 0 },
    { value: "large", label: "Large", price: 3 },
  ];

  const calculateTotalPrice = () => {
    const basePrice = parseFloat(product.price.replace("$", ""));
    const sizePrice =
      sizeOptions.find((size) => size.value === selectedSize)?.price || 0;
    return (basePrice + sizePrice) * quantity;
  };

  return (
    <>
      <Header />
      <section className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-12 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8"></div>

          {/* Product Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
              {/* Image Section */}
              <div className="space-y-6">
                <div className="relative group">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-96 object-cover rounded-2xl shadow-lg group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {product.isPopular && (
                      <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                        <FontAwesomeIcon icon={faFire} className="text-sm" />
                        Popular
                      </span>
                    )}
                    {product.isVegetarian && (
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                        <FontAwesomeIcon icon={faLeaf} className="text-sm" />
                        Vegetarian
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <FontAwesomeIcon
                      icon={faClock}
                      className="text-orange-500 text-xl mb-2"
                    />
                    <p className="font-semibold text-gray-800">25 min</p>
                    <p className="text-sm text-gray-600">Prep Time</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <FontAwesomeIcon
                      icon={faUtensils}
                      className="text-orange-500 text-xl mb-2"
                    />
                    <p className="font-semibold text-gray-800">
                      {product.category}
                    </p>
                    <p className="text-sm text-gray-600">Category</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <FontAwesomeIcon
                      icon={faStar}
                      className="text-yellow-500 text-xl mb-2"
                    />
                    <p className="font-semibold text-gray-800">4.8</p>
                    <p className="text-sm text-gray-600">Rating</p>
                  </div>
                </div>
              </div>

              {/* Details Section */}
              <div className="space-y-6">
                <div>
                  <h1 className="text-4xl font-bold text-gray-800 mb-3">
                    {product.name}
                  </h1>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FontAwesomeIcon
                          key={star}
                          icon={faStar}
                          className={`text-sm ${
                            star <= 4 ? "text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="text-gray-600 ml-2">(128 reviews)</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800">Size</h3>
                  <div className="flex gap-3">
                    {sizeOptions.map((size) => (
                      <button
                        key={size.value}
                        onClick={() => setSelectedSize(size.value)}
                        className={`flex-1 py-3 px-4 rounded-2xl border-2 font-semibold transition-all duration-300 ${
                          selectedSize === size.value
                            ? "border-orange-500 bg-orange-50 text-orange-500"
                            : "border-gray-200 text-gray-600 hover:border-orange-300"
                        }`}>
                        <div>{size.label}</div>
                        {size.price !== 0 && (
                          <div className="text-sm">
                            {size.price > 0
                              ? `+$${size.price}`
                              : `-$${Math.abs(size.price)}`}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    Quantity
                  </h3>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-2xl flex items-center justify-center transition-colors duration-300">
                      <FontAwesomeIcon
                        icon={faMinus}
                        className="text-gray-600"
                      />
                    </button>
                    <span className="text-2xl font-bold text-gray-800 w-12 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-2xl flex items-center justify-center transition-colors duration-300">
                      <FontAwesomeIcon
                        icon={faPlus}
                        className="text-gray-600"
                      />
                    </button>
                  </div>
                </div>

                <div className="space-y-6 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-800">
                      Total
                    </span>
                    <span className="text-3xl font-bold text-orange-500">
                      ${calculateTotalPrice().toFixed(2)}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      addToCart(
                        product,
                        quantity,
                        selectedSize,
                        calculateTotalPrice()
                      )
                    }
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-3">
                    <FontAwesomeIcon icon={faShoppingCart} />
                    Add to Cart - ${calculateTotalPrice().toFixed(2)}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Fresh Ingredients</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Customizable</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Free Delivery</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>30-min Guarantee</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
