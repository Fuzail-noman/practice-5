import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo2.png";
import { useNavigate } from "react-router";

export default function Sign_up() {
  const navigate = useNavigate();

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      return setMessage("❌ Passwords do not match");
    }

    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      if (res.data.success) {
        setSuccess(true);
        setMessage("Signup successful");

        setTimeout(() => {
          navigate("/signin");
        }, 1500);
      } else {
        setMessage(res.data.message);
      }
    } catch (err) {
      setMessage("Server error");
    }

    setLoading(false);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#050B18] px-4">

      <div className="absolute w-80 h-80 bg-yellow-500/10 blur-3xl rounded-full top-10 left-10 animate-pulse"></div>
      <div className="absolute w-80 h-80 bg-yellow-400/10 blur-3xl rounded-full bottom-10 right-10 animate-pulse"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">

          <img src={logo} className="h-20 mx-auto mb-6" />

          <h1 className="text-white text-3xl text-center font-bold">
            Create Account
          </h1>

          <p className="text-gray-400 text-center mb-6">
            Join Lumora Living
          </p>

          {message && (
            <p className="text-yellow-400 text-center mb-3">{message}</p>
          )}

          <AnimatePresence>
            {success && (
              <motion.div className="bg-green-500/10 border border-green-400 text-green-300 text-center p-3 rounded-xl mb-3">
                ✅ Account Created
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              name="name"
              onChange={handleChange}
              placeholder="Name"
              className="w-full p-3 rounded-xl bg-white/5 text-white border border-white/10"
            />

            <input
              name="email"
              type="email"
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-3 rounded-xl bg-white/5 text-white border border-white/10"
            />

            <input
              name="password"
              type="password"
              onChange={handleChange}
              placeholder="Password"
              className="w-full p-3 rounded-xl bg-white/5 text-white border border-white/10"
            />

            <input
              name="confirmPassword"
              type="password"
              onChange={handleChange}
              placeholder="Confirm Password"
              className="w-full p-3 rounded-xl bg-white/5 text-white border border-white/10"
            />

            <button className="w-full py-3 bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-bold rounded-xl">
              {loading ? "Creating..." : "Sign Up"}
            </button>
          </form>

          <p className="text-center text-gray-400 mt-6 text-sm">
            Already have an account?{" "}
            <a href="/signin" className="text-yellow-400">
              Sign in
            </a>
          </p>

        </div>
      </motion.div>
    </div>
  );
}