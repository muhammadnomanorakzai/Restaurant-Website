import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./MyOrders.css";
import { AuthContext } from "../../Context/UserContext/UserContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingBag,
  faClock,
  faCheckCircle,
  faTimesCircle,
  faTruck,
  faStar,
  faRedo,
  faEye,
  faCalendarAlt,
  faReceipt,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

export default function MyOrders() {
  const { state } = useContext(AuthContext);
  const user = state.currentUser;

  // Mock orders data
  const orders = [
    {
      id: "ORD-001",
      date: "2024-01-15",
      items: [
        { name: "Hawaiian Pizza", quantity: 1, price: "$8.00" },
        { name: "Mint Lemonade", quantity: 2, price: "$15.00" },
      ],
      total: "$23.00",
      status: "delivered",
      deliveryAddress: "123 Food Street, Gulberg, Lahore",
      estimatedDelivery: "30-45 min",
      rating: 5,
    },
    {
      id: "ORD-002",
      date: "2024-01-12",
      items: [
        { name: "Cheese Burger", quantity: 2, price: "$18.00" },
        { name: "Classic Waffles", quantity: 1, price: "$10.00" },
        { name: "Chocolate Icecream", quantity: 1, price: "$12.00" },
      ],
      total: "$40.00",
      status: "delivered",
      deliveryAddress: "123 Food Street, Gulberg, Lahore",
      estimatedDelivery: "25-35 min",
      rating: 4,
    },
    {
      id: "ORD-003",
      date: "2024-01-10",
      items: [
        { name: "Butterscotch Cake", quantity: 1, price: "$7.00" },
        { name: "Martinez Cocktail", quantity: 2, price: "$10.00" },
      ],
      total: "$17.00",
      status: "processing",
      deliveryAddress: "123 Food Street, Gulberg, Lahore",
      estimatedDelivery: "20-30 min",
      rating: null,
    },
    {
      id: "ORD-004",
      date: "2024-01-08",
      items: [
        { name: "Fried Eggs", quantity: 2, price: "$22.00" },
        { name: "Hawaiian Pizza", quantity: 1, price: "$8.00" },
      ],
      total: "$30.00",
      status: "cancelled",
      deliveryAddress: "123 Food Street, Gulberg, Lahore",
      estimatedDelivery: "35-45 min",
      rating: null,
    },
    {
      id: "ORD-005",
      date: "2024-01-05",
      items: [
        { name: "Mint Lemonade", quantity: 1, price: "$15.00" },
        { name: "Cheese Burger", quantity: 1, price: "$9.00" },
      ],
      total: "$24.00",
      status: "delivered",
      deliveryAddress: "123 Food Street, Gulberg, Lahore",
      estimatedDelivery: "30-40 min",
      rating: 5,
    },
  ];

  if (!user) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center px-6">
          <div className="text-center bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full">
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🔒</span>
            </div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Access Denied
            </h2>
            <p className="text-gray-600 mb-8">
              Please log in to view your orders.
            </p>
            <Link
              to="/login"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center gap-3">
              Go to Login
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const getStatusConfig = (status) => {
    switch (status) {
      case "delivered":
        return {
          color: "text-green-600 bg-green-100",
          icon: faCheckCircle,
          label: "Delivered",
        };
      case "processing":
        return {
          color: "text-blue-600 bg-blue-100",
          icon: faClock,
          label: "Processing",
        };
      case "cancelled":
        return {
          color: "text-red-600 bg-red-100",
          icon: faTimesCircle,
          label: "Cancelled",
        };
      case "on-the-way":
        return {
          color: "text-purple-600 bg-purple-100",
          icon: faTruck,
          label: "On the Way",
        };
      default:
        return {
          color: "text-gray-600 bg-gray-100",
          icon: faClock,
          label: "Pending",
        };
    }
  };

  const getStatusProgress = (status) => {
    switch (status) {
      case "processing":
        return { step: 1, total: 4, label: "Order Confirmed" };
      case "on-the-way":
        return { step: 3, total: 4, label: "Out for Delivery" };
      case "delivered":
        return { step: 4, total: 4, label: "Delivered" };
      case "cancelled":
        return { step: 0, total: 4, label: "Cancelled" };
      default:
        return { step: 1, total: 4, label: "Order Placed" };
    }
  };

  const renderRatingStars = (rating) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <FontAwesomeIcon
            key={star}
            icon={faStar}
            className={`text-sm ${
              star <= rating ? "text-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  const totalOrders = orders.length;
  const deliveredOrders = orders.filter(
    (order) => order.status === "delivered"
  ).length;
  const totalSpent = orders.reduce((total, order) => {
    return total + parseFloat(order.total.replace("$", ""));
  }, 0);

  return (
    <>
      <Header />
      <section className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-12 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              My Orders
            </h1>
            <p className="oder-space text-xl text-gray-600">
              Track and manage your food orders
            </p>
          </div>

          {/* Order Stats */}
          <div className="oder-space grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon
                  icon={faShoppingBag}
                  className="text-orange-500 text-xl"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">
                {totalOrders}
              </h3>
              <p className="text-gray-600">Total Orders</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  className="text-green-500 text-xl"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">
                {deliveredOrders}
              </h3>
              <p className="text-gray-600">Delivered</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon
                  icon={faReceipt}
                  className="text-blue-500 text-xl"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">
                ${totalSpent.toFixed(2)}
              </h3>
              <p className="text-gray-600">Total Spent</p>
            </div>
          </div>

          {/* Orders List */}
          <div className="oder-space space-y-6">
            {orders.map((order) => {
              const statusConfig = getStatusConfig(order.status);
              const progress = getStatusProgress(order.status);

              return (
                <div
                  key={order.id}
                  className="bg-white oder-space rounded-3xl shadow-2xl overflow-hidden">
                  {/* Order Header */}
                  <div className="border-b border-gray-200 p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">
                          Order #{order.id}
                        </h3>
                        <p className="text-gray-600 flex items-center gap-2 mt-1">
                          <FontAwesomeIcon
                            icon={faCalendarAlt}
                            className="text-orange-500"
                          />
                          Placed on{" "}
                          {new Date(order.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 ${statusConfig.color}`}>
                          <FontAwesomeIcon icon={statusConfig.icon} />
                          {statusConfig.label}
                        </span>
                        <span className="text-2xl font-bold text-orange-500">
                          {order.total}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Order Progress */}
                  {order.status !== "cancelled" && (
                    <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">
                          {progress.label}
                        </span>
                        <span className="text-sm text-gray-500">
                          Step {progress.step} of {progress.total}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                          style={{
                            width: `${(progress.step / progress.total) * 100}%`,
                          }}></div>
                      </div>
                    </div>
                  )}

                  {/* Order Items */}
                  <div className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Items List */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-800 mb-4">
                          Order Items
                        </h4>
                        <div className="space-y-3">
                          {order.items.map((item, index) => (
                            <div
                              key={index}
                              className="flex justify-between items-center py-2 border-b border-gray-100">
                              <div>
                                <p className="font-medium text-gray-800">
                                  {item.name}
                                </p>
                                <p className="text-sm text-gray-600">
                                  Qty: {item.quantity}
                                </p>
                              </div>
                              <span className="font-semibold text-gray-800">
                                {item.price}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Order Details */}
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-3">
                            Delivery Information
                          </h4>
                          <div className="space-y-2">
                            <p className="flex items-center gap-2 text-gray-600">
                              <FontAwesomeIcon
                                icon={faMapMarkerAlt}
                                className="text-orange-500"
                              />
                              {order.deliveryAddress}
                            </p>
                            <p className="flex items-center gap-2 text-gray-600">
                              <FontAwesomeIcon
                                icon={faClock}
                                className="text-orange-500"
                              />
                              Estimated: {order.estimatedDelivery}
                            </p>
                          </div>
                        </div>

                        {/* Rating Section for Delivered Orders */}
                        {order.status === "delivered" && (
                          <div className="bg-green-50 rounded-2xl p-4">
                            <h5 className="font-semibold text-gray-800 mb-2">
                              Your Rating
                            </h5>
                            {order.rating ? (
                              <div className="flex items-center gap-3">
                                {renderRatingStars(order.rating)}
                                <span className="text-sm text-gray-600">
                                  Thanks for your feedback!
                                </span>
                              </div>
                            ) : (
                              <button className="text-orange-500 hover:text-orange-600 font-semibold text-sm flex items-center gap-2">
                                <FontAwesomeIcon icon={faStar} />
                                Rate this order
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Order Actions */}
                  <div className="border-t border-gray-200 p-6 bg-gray-50">
                    <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FontAwesomeIcon icon={faReceipt} />
                        Need help with this order?
                      </div>
                      <div className="flex gap-3">
                        {order.status === "delivered" && (
                          <>
                            <button className="px-4 py-2 border border-orange-500 text-orange-500 rounded-2xl hover:bg-orange-500 hover:text-white transition-colors flex items-center gap-2">
                              <FontAwesomeIcon icon={faRedo} />
                              Reorder
                            </button>
                            {!order.rating && (
                              <button className="px-4 py-2 bg-orange-500 text-white rounded-2xl hover:bg-orange-600 transition-colors flex items-center gap-2">
                                <FontAwesomeIcon icon={faStar} />
                                Rate Order
                              </button>
                            )}
                          </>
                        )}
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-2xl hover:bg-gray-100 transition-colors flex items-center gap-2">
                          <FontAwesomeIcon icon={faEye} />
                          View Details
                        </button>
                        {order.status === "processing" && (
                          <button className="px-4 py-2 border border-red-500 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-colors">
                            Cancel Order
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty State (if no orders) */}
          {orders.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FontAwesomeIcon
                  icon={faShoppingBag}
                  className="text-gray-400 text-3xl"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                No Orders Yet
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                You haven't placed any orders yet. Start exploring our menu and
                place your first order!
              </p>
              <Link
                to="/menu"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center gap-3">
                <FontAwesomeIcon icon={faShoppingBag} />
                Browse Menu
              </Link>
            </div>
          )}

          {/* Load More Button */}
          {orders.length > 0 && (
            <div className="oder-space text-center mt-12">
              <button className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105">
                Load More Orders
              </button>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
