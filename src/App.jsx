import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Settings from "./pages/Settings";
import { ProtectedRoute, PublicRoute } from "./components/RouteGuard";

function ServicesConfig() {
  const divisions = [
    { code: "MEP", name: "Mechanical, Electrical & Plumbing", count: "12 active projects" },
    { code: "FIRE", name: "Firefighting & Alarm Systems", count: "8 active projects" },
    { code: "CIVIL", name: "Civil, Gypsum & Cladding", count: "15 active projects" },
    { code: "CLEAN", name: "Commercial & Office Cleaning", count: "25 active sites" },
    { code: "MANPOWER", name: "Skilled & Unskilled Labor Supply", count: "100+ deployed" },
    { code: "UTILITY", name: "Infrastructure & Trench Piping", count: "6 active contracts" }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#390066] tracking-tight">Trade Divisions & Contracts</h1>
        <p className="text-xs sm:text-sm text-[#645b70] mt-1">Operational divisions from Yashin Facilities Management brochure.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {divisions.map((d, i) => (
          <div key={i} className="p-6 rounded-3xl bg-white border border-[#390066]/10 shadow-xs flex flex-col justify-between">
            <div>
              <span className="px-3 py-1 rounded-full bg-[#f3e8ff] text-[#390066] text-xs font-bold">{d.code}</span>
              <h3 className="text-lg font-bold text-[#390066] mt-4 mb-2">{d.name}</h3>
              <p className="text-xs text-[#645b70]">{d.count}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#390066]">
              <span>Active in Qatar</span>
              <span className="w-2 h-2 rounded-full bg-[#390066]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CredentialsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#390066] tracking-tight">Commercial Credentials</h1>
        <p className="text-xs sm:text-sm text-[#645b70] mt-1">Official Qatar entity registration details.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        <div className="p-8 rounded-3xl bg-white border border-[#390066]/10 shadow-xs space-y-4">
          <h3 className="text-lg font-bold text-[#390066]">Company Details</h3>
          <div className="text-xs space-y-2 text-[#645b70]">
            <p><strong>Name:</strong> Yashin Facilities Management and Services W.L.L.</p>
            <p><strong>Arabic:</strong> یاش فسيليتي مانيجمانت اند سيرفيسس ذ.م.م</p>
            <p><strong>C.R. Number:</strong> 191809</p>
            <p><strong>Established:</strong> 2014</p>
            <p><strong>P.O. Box:</strong> 6288, Doha – State of Qatar</p>
            <p><strong>Hotlines:</strong> +974 7771 5332 / +974 7776 2177</p>
            <p><strong>Email:</strong> somuns713@gmail.com</p>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-white border border-[#390066]/10 shadow-xs space-y-4">
          <h3 className="text-lg font-bold text-[#390066]">Leadership Roster</h3>
          <div className="text-xs space-y-3 text-[#645b70]">
            <div className="p-3 rounded-2xl bg-[#faf8fc]">
              <p className="font-bold text-[#390066]">MD. SOMUN ABDUL</p>
              <p className="text-[11px] text-[#645b70]">Managing Director</p>
            </div>
            <div className="p-3 rounded-2xl bg-[#faf8fc]">
              <p className="font-bold text-[#390066]">OMAR FARUK</p>
              <p className="text-[11px] text-[#645b70]">Operations Supervisor</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* Public Route: Logged-in user yaha nahi aa sakta (direct dashboard bhej dega) */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Protected Routes: Bina login ke dashboard ya koi page open nahi hoga */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/"
            element={
              <Layout>
                <Dashboard />
              </Layout>
            }
          />
          <Route
            path="/services-config"
            element={
              <Layout>
                <ServicesConfig />
              </Layout>
            }
          />
          <Route
            path="/credentials"
            element={
              <Layout>
                <CredentialsPage />
              </Layout>
            }
          />
          <Route
            path="/settings"
            element={
              <Layout>
                <Settings />
              </Layout>
            }
          />
        </Route>

      </Routes>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </BrowserRouter>
  );
}
