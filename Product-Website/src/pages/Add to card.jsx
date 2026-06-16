import { useEffect, useState } from "react";
import Navbar from "../Navbar/navbar";
import Footer from "../footer/footer";
import { useNavigate } from "react-router";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const cartKey = user ? `cart_${user.id}` : null;

  useEffect(() => {
    if (!cartKey) return;

    const data = JSON.parse(localStorage.getItem(cartKey)) || [];
    setCart(data);
  }, []);

  const saveCart = (updated) => {
    setCart(updated);
    localStorage.setItem(cartKey, JSON.stringify(updated));
  };

  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    saveCart(updated);
  };

  const decreaseQty = (id) => {
    let updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );

    updated = updated.filter((i) => i.quantity > 0);
    saveCart(updated);
  };

  const deleteItem = (id) => {
    const updated = cart.filter((i) => i.id !== id);
    saveCart(updated);
  };

  // subtotal
  const subtotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );

  const delivery = 1000;
  const grandTotal = subtotal + delivery;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#06142E] p-10 text-white">

        <h1 className="text-4xl mb-8 font-bold">My Cart</h1>

        {/* CART ITEMS */}
        {cart.length === 0 ? (
          <p className="text-gray-400">Cart Empty</p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="bg-white/10 p-4 rounded-xl flex justify-between items-center mb-3"
            >
              <div>
                <h2 className="text-lg font-semibold">
                  {item.name}
                </h2>
                <p className="text-yellow-400">
                  Rs {item.price}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="px-3 py-1 bg-red-500 rounded"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="px-3 py-1 bg-green-500 rounded"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="text-yellow-400 font-bold">
                  Rs {item.price * item.quantity}
                </p>

                <button
                  onClick={() => deleteItem(item.id)}
                  className="text-red-400 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}

        {/* SUMMARY */}
        <div className="mt-10 bg-white/10 p-6 rounded-xl">

          <h2 className="text-xl font-bold mb-4">
            Order Summary
          </h2>

          {/* SUBTOTAL (like product style) */}
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>Rs {subtotal}</span>
          </div>

          {/* DELIVERY as product style */}
          <div className="flex justify-between mb-2 text-yellow-400">
            <span>Delivery Charge</span>
            <span>Rs {delivery}</span>
          </div>

          <hr className="border-white/20 my-3" />

          {/* TOTAL */}
          <div className="flex justify-between text-xl font-bold">
            <span>Total</span>
            <span>Rs {grandTotal}</span>
          </div>

          <button
            onClick={() => navigate("/checkout-step1")}
            className="w-full mt-5 bg-yellow-400 text-black py-3 rounded-xl font-bold"
          >
            Checkout
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}