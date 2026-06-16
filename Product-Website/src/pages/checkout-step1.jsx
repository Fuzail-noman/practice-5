import { useNavigate } from "react-router";

export default function CheckoutStep1() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#08101F] text-white">
        <h2 className="text-xl text-red-400">Please login first</h2>
      </div>
    );
  }

  const cartKey = `cart_${user.id}`;
  const cart = JSON.parse(localStorage.getItem(cartKey) || "[]");

  // safe calculation
  const subtotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  const delivery = 1000;
  const total = subtotal + delivery;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#08101F] text-white">

      <h1 className="text-3xl text-yellow-400 mb-6 font-bold">
        Checkout Summary
      </h1>

      {/* 👇 PRODUCT STYLE BILL BOX */}
      <div className="bg-white/10 p-6 rounded-xl w-[300px] mb-6">
        <p className="flex justify-between">
          <span>Subtotal</span>
          <span>Rs {subtotal}</span>
        </p>

        <p className="flex justify-between text-yellow-400 mt-2">
          <span>Delivery</span>
          <span>Rs {delivery}</span>
        </p>

        <hr className="my-3 border-white/20" />

        <p className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span>Rs {total}</span>
        </p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => navigate("/checkout-step2?type=whatsapp")}
          className="px-6 py-3 bg-green-500 rounded-xl font-bold"
        >
          WhatsApp
        </button>

        <button
          onClick={() => navigate("/checkout-step2?type=email")}
          className="px-6 py-3 bg-blue-500 rounded-xl font-bold"
        >
          Email
        </button>
      </div>
    </div>
  );
}