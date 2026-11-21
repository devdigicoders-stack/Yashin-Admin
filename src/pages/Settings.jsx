import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { FiLock, FiKey, FiCheck, FiShield } from "react-icons/fi";

export default function Settings() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const storedUser = localStorage.getItem("yashin_admin_user");
  const user = storedUser ? JSON.parse(storedUser) : { username: "admin", email: "admin@yashin.qa" };

  const validate = () => {
    const err = {};
    if (!currentPassword) {
      err.currentPassword = "Current password is required";
    }
    if (!newPassword) {
      err.newPassword = "New password is required";
    } else if (newPassword.length < 6) {
      err.newPassword = "New password must be at least 6 characters long";
    }
    if (newPassword !== confirmPassword) {
      err.confirmPassword = "New passwords do not match";
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
    try {
      const token = localStorage.getItem("yashin_admin_token");
      const res = await axios.post(
        `${apiUrl}/admin/change-password`,
        {
          currentPassword,
          newPassword
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      Swal.fire({
        title: "Password Changed!",
        text: res.data.message || "Your admin password has been updated securely.",
        icon: "success",
        confirmButtonColor: "#163b35"
      });

      toast.success("Password updated successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setErrors({});
    } catch (err) {
      const msg = err.response?.data?.error || "Failed to update password.";
      toast.error(msg);
      setErrors({ form: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#163b35] tracking-tight">
          Account & Security Settings
        </h1>
        <p className="text-xs sm:text-sm text-[#5e6b66] mt-1">
          Manage admin profile credentials and update your account password.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left: Change Password Form */}
        <div className="md:col-span-7 bg-white p-8 rounded-3xl border border-[#163b35]/10 shadow-xs">
          
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-[#ddede7] text-[#163b35] flex items-center justify-center font-bold">
              <FiKey className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#163b35]">Change Admin Password</h2>
              <p className="text-xs text-[#5e6b66]">Ensure your new password has at least 6 characters.</p>
            </div>
          </div>

          {errors.form && (
            <div className="mb-6 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
              {errors.form}
            </div>
          )}

          <form onSubmit={handlePasswordChange} className="space-y-4">
            
            {/* Current Password */}
            <div>
              <label className="block text-xs font-bold text-[#163b35] mb-1">
                Current Password *
              </label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => {
                    setCurrentPassword(e.target.value);
                    if (errors.currentPassword) setErrors({ ...errors, currentPassword: null, form: null });
                  }}
                  placeholder="Enter current password"
                  className={`w-full pl-11 pr-4 py-3 rounded-full bg-[#f7f8f5] border outline-none text-xs sm:text-sm text-[#17201d] transition-all ${
                    errors.currentPassword ? "border-red-400 bg-red-50/20" : "border-slate-200 focus:border-[#163b35]"
                  }`}
                />
              </div>
              {errors.currentPassword && (
                <p className="text-[11px] text-red-500 mt-1 pl-3 font-semibold">{errors.currentPassword}</p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label className="block text-xs font-bold text-[#163b35] mb-1">
                New Password *
              </label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (errors.newPassword) setErrors({ ...errors, newPassword: null, form: null });
                  }}
                  placeholder="Enter minimum 6 characters"
                  className={`w-full pl-11 pr-4 py-3 rounded-full bg-[#f7f8f5] border outline-none text-xs sm:text-sm text-[#17201d] transition-all ${
                    errors.newPassword ? "border-red-400 bg-red-50/20" : "border-slate-200 focus:border-[#163b35]"
                  }`}
                />
              </div>
              {errors.newPassword && (
                <p className="text-[11px] text-red-500 mt-1 pl-3 font-semibold">{errors.newPassword}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-bold text-[#163b35] mb-1">
                Confirm New Password *
              </label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: null, form: null });
                  }}
                  placeholder="Re-type new password"
                  className={`w-full pl-11 pr-4 py-3 rounded-full bg-[#f7f8f5] border outline-none text-xs sm:text-sm text-[#17201d] transition-all ${
                    errors.confirmPassword ? "border-red-400 bg-red-50/20" : "border-slate-200 focus:border-[#163b35]"
                  }`}
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-[11px] text-red-500 mt-1 pl-3 font-semibold">{errors.confirmPassword}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-[#163b35] hover:bg-[#0d2723] text-[#d8f36a] font-bold text-xs sm:text-sm transition-all shadow-xs flex items-center justify-center gap-2 hover:scale-[1.01] cursor-pointer mt-4"
            >
              <span>{loading ? "Updating Password..." : "Update Password"}</span>
              <FiCheck className="w-4 h-4" />
            </button>

          </form>

        </div>

        {/* Right: Profile Info Box */}
        <div className="md:col-span-5 space-y-6">
          
          <div className="bg-white p-7 rounded-3xl border border-[#163b35]/10 shadow-xs">
            <span className="text-xs font-bold text-[#5e6b66] uppercase tracking-wider">Active Admin</span>
            <div className="flex items-center gap-4 mt-3 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#163b35] text-[#d8f36a] flex items-center justify-center font-black text-xl">
                {user.username ? user.username.substring(0, 2).toUpperCase() : "AD"}
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#163b35]">{user.username}</h3>
                <p className="text-xs text-[#5e6b66]">{user.email || "admin@yashin.qa"}</p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-[#5e6b66] pt-4 border-t border-slate-100">
              <p><strong>Role:</strong> <span className="text-[#163b35] font-semibold">{user.role || "Super Admin"}</span></p>
              <p><strong>System Auth:</strong> Bcrypt (10 rounds hash)</p>
              <p><strong>Session:</strong> JWT 24-Hour Expiry</p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#ddede7]/60 border border-[#163b35]/10 text-xs text-[#163b35] space-y-2">
            <p className="font-bold flex items-center gap-1.5">
              <FiShield className="w-4 h-4 text-[#163b35]" />
              Security Note:
            </p>
            <p className="text-[11px] text-[#5e6b66] leading-relaxed">
              After updating your password, your current session stays active. When you log out, you must use your newly set password to sign in again.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
