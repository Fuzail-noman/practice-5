import { Routes, Route } from "react-router";
import LumoraLivingUI from "./pages/Home";
import About from "./pages/About";
import Collection from "./pages/Collection";
import Offer from "./pages/offer";

import Sign_up from "./form/Sign_up";
import Sign_in from "./form/Sign_in";
import Cart from "./pages/Add to card";
import CheckoutStep1 from "./pages/checkout-step1";
import CheckoutStep2 from "./pages/checkout-step2";
import OrderSuccess from "./pages/order-success";
import SignOut from "./pages/SignOut";
import ForgotPassword from "./form/forgotpassword";

function App() {
  return (
    <Routes>

      {/* MAIN PAGES */}
      <Route path="/" element={<LumoraLivingUI />} />
      <Route path="/about" element={<About />} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/offer" element={<Offer />} />
      <Route path="/signout" element={<SignOut />} />

      {/* AUTH */}
      <Route path="/signin" element={<Sign_in />} />
      <Route path="/signup" element={<Sign_up />} />
      <Route path="/forgotpassword" element={<ForgotPassword />} />

      {/* 🛒 CART FLOW */}
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout-step1" element={<CheckoutStep1 />} />
      <Route path="/checkout-step2" element={<CheckoutStep2 />} />
      <Route path="/order-success" element={<OrderSuccess />} />

    </Routes>
  );
}

export default App;