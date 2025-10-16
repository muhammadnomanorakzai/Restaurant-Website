import React from "react";
import { Routes, Route } from "react-router-dom";
import Register from "./components/Register/Register";
import Login from "./components/Login/Login";
import Home from "./components/Home/Home";
import AuthProvider from "./Context/UserContext/UserContext";
import ProtectRoutes from "./Router/ProtectRoutes/ProtectRoutes";
import RedirectIfAuthenticated from "./Router/RedirectIfAuthenticated/RedirectIfAuthenticated";
import Menu from "./components/Menu/Menu";
import ProductDetail from "./components/ProductDetail/ProductDetail";
import About from "./components/About/About";
import BookTable from "./components/BookTable/BookTable";
import Contact from "./components/Contact/Contact";
import Cart from "./components/Cart/Cart";
import { CartProvider } from "./Context/CartContext";
import CartToast from "./components/CartToast/CartToast";
import { useCart } from "./Context/CartContext";
import "./App.css";
import Profile from "./components/Profile/Profile";
import MyOrders from "./components/MyOrders/MyOrders";

const Layout = ({ children }) => {
  const { showToast, toastMessage, showCartToast } = useCart();

  return (
    <>
      {children}
      <CartToast
        show={showToast}
        message={toastMessage}
        onClose={() => showCartToast("")}
      />
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Layout>
          <Routes>
            <Route element={<ProtectRoutes />}>
              <Route path="/" element={<Home />}></Route>
              <Route path="/menu" element={<Menu />}></Route>
              <Route path="/about" element={<About />}></Route>
              <Route path="/cart" element={<Cart />}></Route>
              <Route path="/booktable" element={<BookTable />}></Route>
              <Route path="/contact" element={<Contact />}></Route>
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/orders" element={<MyOrders />} />
            </Route>

            <Route element={<RedirectIfAuthenticated />}>
              <Route path="/register" element={<Register />}></Route>
              <Route path="/login" element={<Login />}></Route>
            </Route>
          </Routes>
        </Layout>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
