import { useEffect } from "react";
import { useNavigate } from "react-router";

export default function SignOut() {
  const navigate = useNavigate();

  // ✅ auth functions inside same file
  const isLoggedIn = () => {
    return !!localStorage.getItem("token");
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userLoggedIn");
    localStorage.removeItem("userRegistered");
  };

  useEffect(() => {
    // if user is logged in → logout
    if (isLoggedIn()) {
      logout();
    }

    // redirect after 1 sec
    const timer = setTimeout(() => {
      navigate("/signin");
    }, 1000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050B18] text-white">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-red-400">
          Signing you out...
        </h1>
        <p className="text-gray-400 mt-2">
          Please wait
        </p>
      </div>
    </div>
  );
}