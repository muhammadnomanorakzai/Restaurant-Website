import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faTimes } from "@fortawesome/free-solid-svg-icons";

const CartToast = ({ show, message, onClose }) => {
  if (!show) return null;

  return (
    <div className="fixed top-20 right-6 z-50 animate-slide-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-green-200 p-4 max-w-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <FontAwesomeIcon
              icon={faCheckCircle}
              className="text-green-500 text-lg"
            />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-800">Item Added!</p>
            <p className="text-sm text-gray-600">{message}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-200">
            <FontAwesomeIcon icon={faTimes} className="text-gray-500 text-sm" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-1 mt-3">
          <div className="bg-green-500 h-1 rounded-full animate-progress"></div>
        </div>
      </div>
    </div>
  );
};

export default CartToast;
