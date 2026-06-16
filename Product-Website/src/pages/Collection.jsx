import Navbar from "../Navbar/navbar";
import Footer from "../footer/footer";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

export default function Collection() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const products = [
    {
      id: 1,
      name: "Luxury Sofa",
      price: 40000,
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
    },
    {
      id: 2,
      name: "Modern Chair",
      price: 15000,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    },
    {
      id: 3,
      name: "Wooden Table",
      price: 25000,
      image:
        "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85",
    },
  ];

  const addToCart = (product) => {
    const isLogged =
      localStorage.getItem("userLoggedIn") === "true";

    if (!isLogged) {
      navigate("/signin");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    const cartKey = `cart_${user.id}`;

    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      exist.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));

    setMessage(`${product.name} Added To Cart ✅`);

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#06142E] px-8 py-20">

        <h1 className="text-5xl text-white text-center mb-16">
          Our Collection
        </h1>

        <div className="grid md:grid-cols-3 gap-10">

          {products.map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ y: -10 }}
              className="bg-white/5 rounded-3xl overflow-hidden border border-yellow-400/20"
            >
              <img
                src={p.image}
                className="h-72 w-full object-cover"
              />

              <div className="p-6">
                <h2 className="text-white text-2xl font-bold">
                  {p.name}
                </h2>

                <p className="text-yellow-400 text-xl mt-2">
                  Rs {p.price}
                </p>

                <button
                  onClick={() => addToCart(p)}
                  className="mt-5 w-full flex justify-center items-center gap-2 bg-yellow-400 text-black py-3 rounded-2xl font-bold"
                >
                  <ShoppingCart />
                  Add To Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* MESSAGE */}
        {message && (
          <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg">
            {message}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}