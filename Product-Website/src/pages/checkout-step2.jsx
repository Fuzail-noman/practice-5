import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import axios from "axios";
import { motion } from "framer-motion";

export default function CheckoutStep2() {
  const navigate = useNavigate();
  const location = useLocation();

  const method = new URLSearchParams(location.search).get("type");

  const user = JSON.parse(localStorage.getItem("user"));
  const cartKey = user ? `cart_${user.id}` : null;

  const cartItems = cartKey
    ? JSON.parse(localStorage.getItem(cartKey)) || []
    : [];

  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );

  const delivery = 1000;
  const total = subtotal + delivery;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    area: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
navigator.geolocation.getCurrentPosition(async (position) => {
  const location = {
    lat: position.coords.latitude,
    lng: position.coords.longitude,
  };

  await axios.post(
    "http://localhost:5000/api/orders/create",
    {
      name: form.name,
      phone: form.phone,
      city: form.city,
      area: form.area,
      items: cartItems,
      subtotal,
      delivery,
      total,
      method,
      location,
    }
  );
});
  const handleOrder = async () => {
    if (!form.name || !form.phone || !form.city || !form.area) {
      setError("⚠️ Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/orders/create",
        {
          name: form.name,
          phone: form.phone,
          city: form.city,
          area: form.area,
          items: cartItems,
          subtotal,
          delivery,
          total,   // ✅ FIXED TOTAL SENT
          method,
        }
      );

      if (res.data.success) {
        localStorage.removeItem(cartKey);

        if (method === "whatsapp") {
          window.location.href = res.data.whatsappURL;
        } else {
          navigate("/order-success");
        }
      } else {
        setError(res.data.message);
      }
    } catch (err) {
  console.log("ORDER ERROR:", err.response?.data || err.message);
  setError(err.response?.data?.message || err.message);
}

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#08101F] text-white px-4">

      <motion.div className="w-full max-w-md bg-[#101B2D] p-6 rounded-2xl">

        <h1 className="text-2xl text-yellow-400 text-center mb-6 font-bold">
          Shipping Details
        </h1>

        <div className="text-center mb-4 text-sm">
          <p>Subtotal: Rs {subtotal}</p>
          <p className="text-yellow-400">Delivery: Rs {delivery}</p>
          <p className="font-bold">Total: Rs {total}</p>
        </div>

        <input
          name="name"
          placeholder="Name"
          className="w-full p-3 mb-3 bg-white/10 rounded"
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          className="w-full p-3 mb-3 bg-white/10 rounded"
          onChange={handleChange}
        />

        <input
          name="city"
          placeholder="City"
          className="w-full p-3 mb-3 bg-white/10 rounded"
          onChange={handleChange}
        />

        <input
          name="area"
          placeholder="Area"
          className="w-full p-3 mb-3 bg-white/10 rounded"
          onChange={handleChange}
        />

        {error && (
          <p className="text-red-400 text-center mb-3">
            {error}
          </p>
        )}

        <button
          onClick={handleOrder}
          className="w-full py-3 bg-yellow-400 text-black font-bold rounded-xl"
        >
          {loading ? "Processing..." : "Place Order"}
        </button>

      </motion.div>
    </div>
  );
}