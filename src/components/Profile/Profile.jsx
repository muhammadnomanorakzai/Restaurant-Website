import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import "./Profile.css";
import { AuthContext } from "../../Context/UserContext/UserContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faPhone,
  faMapMarkerAlt,
  faEdit,
  faSave,
  faTimes,
  faCalendarAlt,
  faHistory,
  faStar,
  faShoppingBag,
} from "@fortawesome/free-solid-svg-icons";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

export default function Profile() {
  const { state } = useContext(AuthContext);
  const user = state.currentUser;
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });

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
              Please log in to view your profile.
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

  const handleEditToggle = () => {
    if (isEditing) {
      // Reset form when canceling
      setEditedUser({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
      });
    }
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    // Here you would typically make an API call to update the user profile
    console.log("Saving profile:", editedUser);

    // For now, just update the local state
    // In a real app, you'd dispatch an action to update the user in context
    setIsEditing(false);

    // Show success message (you can add a toast notification here)
    alert("Profile updated successfully!");
  };

  const handleInputChange = (field, value) => {
    setEditedUser((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Mock data for user stats
  const userStats = [
    { icon: faShoppingBag, label: "Total Orders", value: "12" },
    { icon: faStar, label: "Reviews", value: "8" },
    { icon: faHistory, label: "Member Since", value: "2024" },
  ];

  // Mock recent orders
  const recentOrders = [
    {
      id: 1,
      items: "Hawaiian Pizza",
      date: "2024-01-15",
      status: "Delivered",
      total: "$24.99",
    },
    {
      id: 2,
      items: "Mint Lemonade",
      date: "2024-01-10",
      status: "Delivered",
      total: "$15.00",
    },
    {
      id: 3,
      items: "Cheese Burger",
      date: "2024-01-08",
      status: "Cancelled",
      total: "$18.50",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "text-green-600 bg-green-100";
      case "Processing":
        return "text-blue-600 bg-blue-100";
      case "Cancelled":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <>
      <Header />
      <section className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-12 px-6 lg:px-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              My Profile
            </h1>
            <p className="profile-space text-xl text-gray-600">
              Manage your account information and preferences
            </p>
          </div>

          <div className="profile-space grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Side - Profile Information */}
            <div className="lg:col-span-2 space-y-8">
              {/* Profile Card */}
              <div className="bg-white rounded-3xl shadow-2xl p-8">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-800">
                    Personal Information
                  </h2>
                  <button
                    onClick={handleEditToggle}
                    className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-semibold transition-all duration-300 ${
                      isEditing
                        ? "bg-gray-500 hover:bg-gray-600 text-white"
                        : "bg-orange-500 hover:bg-orange-600 text-white"
                    }`}>
                    <FontAwesomeIcon icon={isEditing ? faTimes : faEdit} />
                    {isEditing ? "Cancel" : "Edit Profile"}
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Profile Picture and Basic Info */}
                  <div className="flex items-center gap-6 mb-8">
                    <div className="relative">
                      <div className="w-24 h-24 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                      </div>
                      {isEditing && (
                        <button className="absolute -bottom-2 -right-2 bg-orange-500 text-white p-2 rounded-full shadow-lg hover:bg-orange-600 transition-colors">
                          <FontAwesomeIcon icon={faEdit} className="text-sm" />
                        </button>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editedUser.name}
                            onChange={(e) =>
                              handleInputChange("name", e.target.value)
                            }
                            className="border-2 border-orange-200 rounded-2xl px-4 py-2 focus:outline-none focus:border-orange-500"
                            placeholder="Enter your name"
                          />
                        ) : (
                          user.name || "User"
                        )}
                      </h3>
                      <p className="text-gray-600 flex items-center gap-2 mt-1">
                        <FontAwesomeIcon
                          icon={faEnvelope}
                          className="text-orange-500"
                        />
                        {user.email}
                      </p>
                      <p className="text-gray-500 text-sm flex items-center gap-2 mt-1">
                        <FontAwesomeIcon
                          icon={faCalendarAlt}
                          className="text-orange-500"
                        />
                        Member since {user.joinDate || "2024"}
                      </p>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        <FontAwesomeIcon
                          icon={faEnvelope}
                          className="text-orange-500 mr-2"
                        />
                        Email Address
                      </label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={editedUser.email}
                          onChange={(e) =>
                            handleInputChange("email", e.target.value)
                          }
                          className="w-full border-2 border-orange-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-orange-500"
                        />
                      ) : (
                        <p className="text-gray-800 font-medium">
                          {user.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        <FontAwesomeIcon
                          icon={faPhone}
                          className="text-orange-500 mr-2"
                        />
                        Phone Number
                      </label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={editedUser.phone}
                          onChange={(e) =>
                            handleInputChange("phone", e.target.value)
                          }
                          className="w-full border-2 border-orange-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-orange-500"
                          placeholder="+1 (555) 000-0000"
                        />
                      ) : (
                        <p className="text-gray-800 font-medium">
                          {user.phone || "Not provided"}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        <FontAwesomeIcon
                          icon={faMapMarkerAlt}
                          className="text-orange-500 mr-2"
                        />
                        Delivery Address
                      </label>
                      {isEditing ? (
                        <textarea
                          value={editedUser.address}
                          onChange={(e) =>
                            handleInputChange("address", e.target.value)
                          }
                          className="w-full border-2 border-orange-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-orange-500 resize-none"
                          rows="3"
                          placeholder="Enter your delivery address"
                        />
                      ) : (
                        <p className="text-gray-800 font-medium">
                          {user.address || "No address saved"}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Save Button */}
                  {isEditing && (
                    <div className="flex justify-end pt-6">
                      <button
                        onClick={handleSave}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3">
                        <FontAwesomeIcon icon={faSave} />
                        Save Changes
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white profile-space rounded-3xl shadow-2xl p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Recent Orders
                </h2>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl hover:bg-orange-50 transition-colors">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">
                          {order.items}
                        </h4>
                        <p className="text-sm text-gray-600">
                          Order # {order.id} • {order.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-800">{order.total}</p>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${getStatusColor(
                            order.status
                          )}`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-6">
                  <Link
                    to="/orders"
                    className="text-orange-500 hover:text-orange-600 font-semibold inline-flex items-center gap-2">
                    View All Orders
                    <FontAwesomeIcon icon={faHistory} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Side - Stats and Quick Actions */}
            <div className="lg:col-span-1 profile-space space-y-8">
              {/* User Stats */}
              <div className="bg-white rounded-3xl shadow-2xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
                  Your Stats
                </h3>
                <div className="space-y-4">
                  {userStats.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-orange-50 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                          <FontAwesomeIcon
                            icon={stat.icon}
                            className="text-white"
                          />
                        </div>
                        <span className="font-semibold text-gray-700">
                          {stat.label}
                        </span>
                      </div>
                      <span className="text-2xl font-bold text-orange-500">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white profile-space rounded-3xl shadow-2xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <Link
                    to="/orders"
                    className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-orange-50 rounded-2xl transition-colors group">
                    <FontAwesomeIcon
                      icon={faHistory}
                      className="text-orange-500 group-hover:scale-110 transition-transform"
                    />
                    <span className="font-semibold text-gray-700">
                      Order History
                    </span>
                  </Link>
                  <Link
                    to="/favorites"
                    className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-orange-50 rounded-2xl transition-colors group">
                    <FontAwesomeIcon
                      icon={faStar}
                      className="text-orange-500 group-hover:scale-110 transition-transform"
                    />
                    <span className="font-semibold text-gray-700">
                      Favorites
                    </span>
                  </Link>
                  <Link
                    to="/address-book"
                    className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-orange-50 rounded-2xl transition-colors group">
                    <FontAwesomeIcon
                      icon={faMapMarkerAlt}
                      className="text-orange-500 group-hover:scale-110 transition-transform"
                    />
                    <span className="font-semibold text-gray-700">
                      Address Book
                    </span>
                  </Link>
                </div>
              </div>

              {/* Account Security */}
              {/* <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl shadow-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4">Account Security</h3>
                <p className="text-orange-100 mb-4">
                  Keep your account secure with these features
                </p>
                <div className="space-y-2">
                  <button className="w-full text-left py-2 px-3 bg-white bg-opacity-20 rounded-xl hover:bg-opacity-30 transition-colors">
                    Change Password
                  </button>
                  <button className="w-full text-left py-2 px-3 bg-white bg-opacity-20 rounded-xl hover:bg-opacity-30 transition-colors">
                    Two-Factor Authentication
                  </button>
                  <button className="w-full text-left py-2 px-3 bg-white bg-opacity-20 rounded-xl hover:bg-opacity-30 transition-colors">
                    Privacy Settings
                  </button>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
