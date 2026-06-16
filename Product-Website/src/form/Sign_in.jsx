import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo2.png";
import { useNavigate, Link } from "react-router";

export default function Sign_in() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      if (res.data.success) {
        localStorage.setItem(
          "token",
          res.data.token
        );

        localStorage.setItem(
          "userLoggedIn",
          "true"
        );

        localStorage.setItem(
          "user",
          JSON.stringify(
            res.data.user
          )
        );

        setSuccess(true);
        setMessage(
          "Login Successful"
        );

        setTimeout(() => {
          navigate("/");
        }, 1500);
      } else {
        setMessage(
          res.data.message
        );
      }
    } catch (err) {
      setMessage(
        "Server Error"
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050B18] px-4">
      <motion.div className="w-full max-w-md">
        <div className="bg-white/5 backdrop-blur-2xl p-8 rounded-3xl border border-white/10">

          <img
            src={logo}
            className="h-20 mx-auto mb-6"
          />

          <h1 className="text-3xl text-white font-bold text-center">
            Welcome Back
          </h1>

          <p className="text-gray-400 text-center mb-6">
            Sign in to continue
          </p>

          {message && (
            <p className="text-yellow-400 text-center mb-4">
              {message}
            </p>
          )}

          <AnimatePresence>
            {success && (
              <motion.div className="bg-green-500/10 text-green-300 p-3 rounded-xl mb-4 text-center">
                ✅ Logged In
              </motion.div>
            )}
          </AnimatePresence>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={
                handleChange
              }
              className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={
                handleChange
              }
              className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white"
            />

            <div className="text-right">
              <Link
                to="/forgotpassword"
                className="text-yellow-400"
              >
                Forgot Password?
              </Link>
            </div>

            <button className="w-full py-3 bg-yellow-400 text-black rounded-xl font-bold">
              {loading
                ? "Signing In..."
                : "Sign In"}
            </button>
          </form>

          <p className="text-center text-gray-400 mt-6">
            Don't have an account?

            <Link
              to="/signup"
              className="text-yellow-400 ml-2"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}