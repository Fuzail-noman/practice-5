import { useNavigate } from "react-router";
import { motion } from "framer-motion";

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#08101F] text-white px-4">

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
        className="text-center bg-[#101B2D] p-10 rounded-2xl shadow-2xl"
      >

        {/* SUCCESS ICON */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="text-5xl mb-4"
        >
          🎉
        </motion.div>

        <h1 className="text-3xl text-green-400 font-bold mb-2">
          Order Placed Successfully
        </h1>

        <p className="text-gray-400 mb-6">
          We will contact you soon on WhatsApp
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/collection")}
          className="px-6 py-3 bg-yellow-400 text-black rounded-full font-bold"
        >
          Back to Shop
        </motion.button>

      </motion.div>
    </div>
  );
}