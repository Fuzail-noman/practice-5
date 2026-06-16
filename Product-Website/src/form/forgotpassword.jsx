import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();

    if (!email || !newPassword || !confirmPassword) {
      setSuccess(false);
      setMessage("⚠️ Please fill all fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      setSuccess(false);
      setMessage("⚠️ Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        {
          email,
          newPassword,
        }
      );

      if (res.data.success) {
        setSuccess(true);
        setMessage("✅ Password Changed Successfully");

        setTimeout(() => {
          navigate("/signin");
        }, 1500);
      } else {
        setSuccess(false);
        setMessage(res.data.message);
      }
    } catch (err) {
      setSuccess(false);
      setMessage("❌ Server Error");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#050B18] px-4 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute w-80 h-80 bg-yellow-500/10 blur-3xl rounded-full top-10 left-10 animate-pulse"></div>
      <div className="absolute w-80 h-80 bg-yellow-400/10 blur-3xl rounded-full bottom-10 right-10 animate-pulse"></div>

      {/* Back Button */}
      <button
        onClick={() => navigate("/signin")}
        className="absolute top-6 left-6 flex items-center gap-2 border border-yellow-400 text-yellow-400 px-4 py-2 rounded-full hover:bg-yellow-400 hover:text-black transition duration-300"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      {/* Card */}
      <div className="w-full max-w-md z-10">
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">

          <h1 className="text-white text-3xl font-bold text-center">
            Forgot Password
          </h1>

          <p className="text-gray-400 text-center mt-2 mb-6">
            Create your new password
          </p>

          {message && (
            <div
              className={`text-center p-3 rounded-xl mb-4 ${
                success
                  ? "bg-green-500/10 border border-green-400 text-green-300"
                  : "bg-red-500/10 border border-red-400 text-red-300"
              }`}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleReset} className="space-y-5">
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/5 text-white border border-white/10 outline-none focus:border-yellow-400"
            />

            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/5 text-white border border-white/10 outline-none focus:border-yellow-400"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              className="w-full p-3 rounded-xl bg-white/5 text-white border border-white/10 outline-none focus:border-yellow-400"
            />

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-bold hover:scale-105 transition"
            >
              Change Password
            </button>
          </form>

          <p className="text-center text-gray-400 mt-6 text-sm">
            Remember your password?{" "}
            <span
              onClick={() => navigate("/signin")}
              className="text-yellow-400 cursor-pointer hover:underline"
            >
              Sign In
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}