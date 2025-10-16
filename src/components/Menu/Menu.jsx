import React from "react";
import Header from "../Header/Header";
import MenuSection from "./MenuSection/MenuSection";
import OrderApps from "./OrderApps/OrderApps";
import Footer from "../Footer/Footer";
function Menu() {
  return (
    <div>
      {" "}
      <Header />
      <MenuSection />
      <OrderApps />
      <Footer />
    </div>
  );
}

export default Menu;
