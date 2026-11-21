import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { 
  FiGrid, 
  FiLogOut, 
  FiExternalLink, 
  FiShield, 
  FiTool, 
  FiUser, 
  FiKey 
} from "react-icons/fi";

export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("yashin_admin_user");
  const user = storedUser ? JSON.parse(storedUser) : { username: "Admin", role: "Super Admin" };

  const links = [
    { to: "/", label: "Enquiries & Leads", icon: FiGrid },
    { to: "/services-config", label: "Trade Divisions", icon: FiTool },
    { to: "/credentials", label: "Qatar C.R. Profile", icon: FiShield },
    { to: "/settings", label: "Change Password", icon: FiKey },
  ];

  const handleLogout = () => {
    Swal.fire({
      title: "Logout from Admin?",
      text: "You will need to sign in again to access the management portal.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#163b35",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, Logout"
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("yashin_admin_token");
        localStorage.removeItem("yashin_admin_user");
        toast.info("Logged out successfully");
        navigate("/login");
      }
    });
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#f7f8f5] flex flex-col md:flex-row">
      
      {/* FIXED SIDEBAR: screen height par lock rahega, bilkul scroll nahi hoga */}
      <aside className="w-full md:w-64 md:h-screen bg-[#163b35] text-[#f7f8f5] flex flex-col justify-between p-6 shrink-0 border-r border-[#ddede7]/10 z-30 select-none">
        
        <div>
          {/* Brand */}
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-[#ddede7]/10">
            <div className="w-10 h-10 rounded-xl bg-[#d8f36a] text-[#163b35] flex items-center justify-center font-black text-lg shadow-sm">
              ✦
            </div>
            <div>
              <h2 className="text-base font-black tracking-tight text-white uppercase leading-none">
                Yashin Admin
              </h2>
              <span className="text-[10px] text-[#ddede7]/70 font-semibold tracking-wider uppercase">
                Facility Portal
              </span>
            </div>
          </div>

          {/* Current Admin Badge */}
          <div className="mb-6 p-3 rounded-2xl bg-[#0d2723] border border-[#ddede7]/10 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#ddede7] text-[#163b35] flex items-center justify-center font-bold text-xs shrink-0">
              <FiUser className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white truncate">{user.username}</p>
              <p className="text-[10px] text-[#d8f36a] truncate">{user.role || "Admin"}</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[#d8f36a] text-[#163b35] shadow-xs"
                      : "text-[#ddede7]/80 hover:bg-[#0d2723] hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions: Website link & Logout button */}
        <div className="pt-6 border-t border-[#ddede7]/10 space-y-2">
          
       
            

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 rounded-2xl text-red-300 hover:text-white hover:bg-red-950/40 text-xs font-bold transition-all cursor-pointer"
          >
            <FiLogOut className="w-4 h-4 text-red-400" />
            <span>Sign Out</span>
          </button>

        </div>
      </aside>

      {/* SCROLLABLE MAIN CONTENT AREA: Only this container scrolls */}
      <main className="flex-1 h-screen overflow-y-auto p-6 sm:p-10">
        <div className="max-w-7xl mx-auto pb-12">
          {children}
        </div>
      </main>

    </div>
  );
}
