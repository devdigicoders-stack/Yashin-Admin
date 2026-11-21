import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FiLock, FiUser, FiArrowRight, FiShield } from "react-icons/fi";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const err = {};
    if (!username.trim()) {
      err.username = "Username or Email is required";
    }
    if (!password) {
      err.password = "Password is required";
    } else if (password.length < 5) {
      err.password = "Password must be at least 5 characters";
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
    try {
      const res = await axios.post(`${apiUrl}/admin/login`, {
        username: username.trim(),
        password
      });

      // Save token and admin details in localStorage
      localStorage.setItem("yashin_admin_token", res.data.token);
      localStorage.setItem("yashin_admin_user", JSON.stringify(res.data.admin));

      toast.success(`Welcome back, ${res.data.admin.username}!`);
      navigate("/");
    } catch (err) {
      const msg = err.response?.data?.error || "Login failed. Check credentials or backend.";
      toast.error(msg);
      setErrors({ form: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8f5] flex items-center justify-center p-4">
      
      {/* Clevaro Login Card */}
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 border border-[#163b35]/10 shadow-xl">
        
        {/* Brand Icon */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-[#163b35] text-[#d8f36a] flex items-center justify-center font-black text-2xl mx-auto mb-4 shadow-sm">
            ✦
          </div>
          <h1 className="text-2xl font-black text-[#163b35] tracking-tight uppercase">
            Yashin Admin Portal
          </h1>
          <p className="text-xs text-[#5e6b66] mt-1 font-medium">
            Facilities Management & Services W.L.L. • Doha, Qatar
          </p>
        </div>

        {/* Global Error Banner */}
        {errors.form && (
          <div className="mb-6 p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs text-center font-semibold">
            {errors.form}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          
          {/* Username Input */}
          <div>
            <label className="block text-xs font-bold text-[#163b35] mb-1.5 uppercase tracking-wider">
              Username or Email
            </label>
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errors.username) setErrors({ ...errors, username: null });
                }}
                placeholder="Enter admin username"
                className={`w-full pl-11 pr-4 py-3 rounded-full bg-[#f7f8f5] border outline-none text-xs sm:text-sm text-[#17201d] transition-all ${
                  errors.username
                    ? "border-red-400 focus:border-red-500 bg-red-50/30"
                    : "border-slate-200 focus:border-[#163b35]"
                }`}
              />
            </div>
            {errors.username && (
              <p className="text-[11px] text-red-500 mt-1 pl-3 font-semibold">{errors.username}</p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-xs font-bold text-[#163b35] mb-1.5 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: null });
                }}
                placeholder="••••••••"
                className={`w-full pl-11 pr-4 py-3 rounded-full bg-[#f7f8f5] border outline-none text-xs sm:text-sm text-[#17201d] transition-all ${
                  errors.password
                    ? "border-red-400 focus:border-red-500 bg-red-50/30"
                    : "border-slate-200 focus:border-[#163b35]"
                }`}
              />
            </div>
            {errors.password && (
              <p className="text-[11px] text-red-500 mt-1 pl-3 font-semibold">{errors.password}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full bg-[#163b35] hover:bg-[#0d2723] text-[#d8f36a] font-bold text-xs sm:text-sm tracking-tight transition-all shadow-sm flex items-center justify-center gap-2 hover:scale-[1.01] cursor-pointer mt-6"
          >
            <span>{loading ? "Authenticating..." : "Sign In to Admin Portal"}</span>
            <FiArrowRight className="w-4 h-4" />
          </button>

        </form>

        {/* Demo Credentials Hint */}
        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-[11px] text-[#5e6b66]">
            Default Master Login: <strong className="text-[#163b35]">admin</strong> / <strong className="text-[#163b35]">admin123</strong>
          </p>
          <p className="text-[10px] text-slate-400 mt-1">
            Custom admins can be generated using <code>node backend/create-admin.js</code>
          </p>
        </div>

      </div>

    </div>
  );
}
