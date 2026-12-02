import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { 
  FiSearch, 
  FiFilter, 
  FiTrash2, 
  FiEye, 
  FiCheckCircle, 
  FiClock, 
  FiAlertCircle, 
  FiPhone, 
  FiMail, 
  FiBriefcase, 
  FiPlus,
  FiRefreshCw
} from "react-icons/fi";
import { 
  HiOutlineOfficeBuilding, 
  HiOutlineUserGroup, 
  HiOutlineClipboardList 
} from "react-icons/hi";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000/api") + "/enquiries";

export default function Dashboard() {
  const [enquiries, setEnquiries] = useState([]);
  const [stats, setStats] = useState({ totalCount: 0, newCount: 0, inProgressCount: 0, completedCount: 0 });
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [serviceFilter, setServiceFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  // New enquiry form modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newForm, setNewForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    service: "mep",
    scope: ""
  });

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_BASE, {
        params: {
          search,
          status: statusFilter,
          service: serviceFilter,
          page,
          limit: 5
        }
      });
      setEnquiries(res.data.data);
      setStats(res.data.stats);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      toast.error("Could not connect to backend server on port 5000");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [search, statusFilter, serviceFilter, page]);

  // Update status with SweetAlert confirmation
  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.patch(`${API_BASE}/${id}/status`, { status: newStatus });
      toast.success(`Status updated to "${newStatus}"`);
      fetchEnquiries();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  // Delete enquiry with SweetAlert2 confirmation
  const handleDelete = (id, name) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Do you want to permanently delete enquiry from "${name}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#390066",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`${API_BASE}/${id}`);
          Swal.fire({
            title: "Deleted!",
            text: "Enquiry has been deleted.",
            icon: "success",
            confirmButtonColor: "#390066"
          });
          fetchEnquiries();
        } catch (err) {
          toast.error("Failed to delete enquiry");
        }
      }
    });
  };

  // View full details in SweetAlert modal
  const handleView = (enq) => {
    Swal.fire({
      title: `<span style="color:#390066; font-weight:800">${enq.name}</span>`,
      html: `
        <div style="text-align:left; font-size:13px; line-height:1.7; color:#1d122b; padding:10px 0;">
          <p><strong>Tracking ID:</strong> <span style="color:#390066">${enq.id}</span></p>
          <p><strong>Company:</strong> ${enq.company || "Individual / Direct"}</p>
          <p><strong>Phone:</strong> ${enq.phone}</p>
          <p><strong>Email:</strong> ${enq.email}</p>
          <p><strong>Trade Division:</strong> <span style="background:#f3e8ff; color:#390066; padding:2px 8px; border-radius:12px; font-weight:600">${enq.serviceName}</span></p>
          <p><strong>Status:</strong> <span style="background:${enq.status === 'New' ? '#fef3c7' : enq.status === 'In Progress' ? '#e0f2fe' : '#dcfce7'}; padding:2px 8px; border-radius:12px; font-weight:600">${enq.status}</span></p>
          <p><strong>Date Logged:</strong> ${enq.date}</p>
          <hr style="margin:12px 0; border:0; border-top:1px solid #e2e8f0;"/>
          <p><strong>Project Requirements / Scope:</strong></p>
          <div style="background:#faf8fc; border:1px solid #e2e8f0; border-radius:12px; padding:10px; margin-top:4px;">
            ${enq.scope || "No specific details provided."}
          </div>
        </div>
      `,
      confirmButtonText: "Close",
      confirmButtonColor: "#390066"
    });
  };

  // Add new enquiry
  const handleCreateEnquiry = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_BASE, newForm);
      toast.success("New enquiry created successfully!");
      setShowAddModal(false);
      setNewForm({ name: "", company: "", phone: "", email: "", service: "mep", scope: "" });
      fetchEnquiries();
    } catch (err) {
      toast.error("Failed to add enquiry");
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Top Header Row with Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#390066] tracking-tight">
            Enquiries & Contact Management
          </h1>
          <p className="text-xs sm:text-sm text-[#645b70] mt-1">
            Real-time leads from the Yashin Facilities Management website & Qatar field operations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchEnquiries}
            className="p-2.5 rounded-full bg-white border border-[#390066]/15 text-[#390066] hover:bg-[#f3e8ff] transition-all cursor-pointer shadow-xs"
            title="Refresh Table"
          >
            <FiRefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff5b00] hover:from-[#ff5b00] hover:to-[#e65100] text-white font-bold text-xs sm:text-sm tracking-tight transition-all shadow-xs cursor-pointer hover:scale-105"
          >
            <FiPlus className="w-4 h-4" />
            <span>Add Manual Enquiry</span>
          </button>
        </div>
      </div>

      {/* 4 Stats Cards (Clevaro Styling) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-3xl bg-white border border-[#390066]/10 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#f3e8ff] text-[#390066] flex items-center justify-center font-bold text-xl shrink-0">
            <HiOutlineClipboardList className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#645b70] font-semibold uppercase">Total Leads</p>
            <p className="text-2xl font-black text-[#390066]">{stats.totalCount}</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#390066]/10 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xl shrink-0">
            <FiAlertCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-amber-700 font-semibold uppercase">New Enquiries</p>
            <p className="text-2xl font-black text-amber-900">{stats.newCount}</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#390066]/10 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xl shrink-0">
            <FiClock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-blue-700 font-semibold uppercase">In Progress</p>
            <p className="text-2xl font-black text-blue-900">{stats.inProgressCount}</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#390066]/10 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xl shrink-0">
            <FiCheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-emerald-700 font-semibold uppercase">Completed</p>
            <p className="text-2xl font-black text-emerald-900">{stats.completedCount}</p>
          </div>
        </div>

      </div>

      {/* Search & Filter Bar */}
      <div className="p-5 rounded-3xl bg-white border border-[#390066]/10 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative flex-1">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by client name, company, phone, email..."
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#faf8fc] border border-[#390066]/10 focus:border-[#390066] outline-none text-xs sm:text-sm text-[#1d122b]"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          
          <div className="flex items-center gap-1.5 bg-[#faf8fc] px-3 py-1.5 rounded-full border border-[#390066]/10">
            <span className="text-xs font-semibold text-[#645b70]">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="bg-transparent text-xs font-bold text-[#390066] outline-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-[#faf8fc] px-3 py-1.5 rounded-full border border-[#390066]/10">
            <span className="text-xs font-semibold text-[#645b70]">Service:</span>
            <select
              value={serviceFilter}
              onChange={(e) => { setServiceFilter(e.target.value); setPage(1); }}
              className="bg-transparent text-xs font-bold text-[#390066] outline-none cursor-pointer max-w-[130px] truncate"
            >
              <option value="All">All Services</option>
              <option value="mep">MEP Engineering</option>
              <option value="fire">Fire Safety & Alarms</option>
              <option value="civil">Civil & Fit-outs</option>
              <option value="cleaning">Cleaning Services</option>
              <option value="manpower">Manpower Supply</option>
            </select>
          </div>

        </div>

      </div>

      {/* Main Table (Chakra/Tailwind Responsive Clevaro Table) */}
      <div className="rounded-3xl bg-white border border-[#390066]/10 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#390066] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-4 px-6">ID & Date</th>
                <th className="py-4 px-6">Client & Company</th>
                <th className="py-4 px-6">Contact Info</th>
                <th className="py-4 px-6">Service Category</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-[#645b70]">
                    <div className="inline-block w-6 h-6 border-2 border-[#390066] border-t-transparent rounded-full animate-spin mb-2" />
                    <p>Loading enquiries from backend...</p>
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-[#645b70]">
                    No enquiries found matching your search and filter criteria.
                  </td>
                </tr>
              ) : (
                enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-[#faf8fc] transition-colors">
                    
                    {/* ID & Date */}
                    <td className="py-4 px-6 font-semibold text-[#390066]">
                      <div>{enq.id}</div>
                      <div className="text-[11px] text-slate-400 font-normal">{enq.date}</div>
                    </td>

                    {/* Client & Company */}
                    <td className="py-4 px-6">
                      <div className="font-bold text-[#390066]">{enq.name}</div>
                      <div className="text-xs text-[#645b70] flex items-center gap-1 mt-0.5">
                        <HiOutlineOfficeBuilding className="w-3.5 h-3.5 text-slate-400" />
                        <span>{enq.company || "Individual Client"}</span>
                      </div>
                    </td>

                    {/* Contact Info */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1.5 font-medium text-[#1d122b]">
                        <FiPhone className="w-3.5 h-3.5 text-[#390066]" />
                        <span>{enq.phone}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#645b70] mt-0.5">
                        <FiMail className="w-3.5 h-3.5 text-slate-400" />
                        <span>{enq.email}</span>
                      </div>
                    </td>

                    {/* Service */}
                    <td className="py-4 px-6">
                      <span className="px-3 py-1 rounded-full bg-[#f3e8ff] text-[#390066] font-bold text-xs inline-block">
                        {enq.serviceName}
                      </span>
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-4 px-6">
                      <select
                        value={enq.status}
                        onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-full border outline-none cursor-pointer ${
                          enq.status === "New"
                            ? "bg-amber-50 text-amber-800 border-amber-200"
                            : enq.status === "In Progress"
                            ? "bg-blue-50 text-blue-800 border-blue-200"
                            : "bg-emerald-50 text-emerald-800 border-emerald-200"
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleView(enq)}
                          className="p-2 rounded-xl bg-slate-100 hover:bg-[#f3e8ff] text-[#390066] transition-all cursor-pointer"
                          title="View Details"
                        >
                          <FiEye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(enq.id, enq.name)}
                          className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-all cursor-pointer"
                          title="Delete Enquiry"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="py-4 px-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-[#645b70]">
          <span>
            Showing page <strong>{page}</strong> of <strong>{totalPages || 1}</strong>
          </span>

          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="px-4 py-2 rounded-full border border-[#390066]/15 text-[#390066] font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#faf8fc] transition-all cursor-pointer"
            >
              Previous
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 rounded-full border border-[#390066]/15 text-[#390066] font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#faf8fc] transition-all cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Manual Enquiry Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#390066]/10 shadow-2xl relative">
            <h2 className="text-xl font-black text-[#390066] mb-1">Add Manual Enquiry</h2>
            <p className="text-xs text-[#645b70] mb-6">Enter inquiry details received over phone or direct walk-in.</p>

            <form onSubmit={handleCreateEnquiry} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#390066] mb-1">Client Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newForm.name}
                    onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
                    placeholder="e.g. Nasser Al-Khelaifi"
                    className="w-full px-4 py-2.5 rounded-full bg-[#faf8fc] border border-slate-200 outline-none text-xs text-[#1d122b]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#390066] mb-1">Company Name</label>
                  <input
                    type="text"
                    value={newForm.company}
                    onChange={(e) => setNewForm({ ...newForm, company: e.target.value })}
                    placeholder="e.g. Al Sadd Towers"
                    className="w-full px-4 py-2.5 rounded-full bg-[#faf8fc] border border-slate-200 outline-none text-xs text-[#1d122b]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#390066] mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={newForm.phone}
                    onChange={(e) => setNewForm({ ...newForm, phone: e.target.value })}
                    placeholder="+974 XXXX XXXX"
                    className="w-full px-4 py-2.5 rounded-full bg-[#faf8fc] border border-slate-200 outline-none text-xs text-[#1d122b]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#390066] mb-1">Email Address</label>
                  <input
                    type="email"
                    value={newForm.email}
                    onChange={(e) => setNewForm({ ...newForm, email: e.target.value })}
                    placeholder="client@domain.qa"
                    className="w-full px-4 py-2.5 rounded-full bg-[#faf8fc] border border-slate-200 outline-none text-xs text-[#1d122b]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#390066] mb-1">Service Division *</label>
                <select
                  value={newForm.service}
                  onChange={(e) => setNewForm({ ...newForm, service: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-full bg-[#faf8fc] border border-slate-200 outline-none text-xs text-[#1d122b]"
                >
                  <option value="mep">MEP & Substation Works</option>
                  <option value="fire">Firefighting & Alarm Systems</option>
                  <option value="civil">Civil Works, Gypsum & Cladding</option>
                  <option value="cleaning">Commercial & Residential Cleaning</option>
                  <option value="manpower">Manpower Supply</option>
                  <option value="utility">Utility Infrastructure</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#390066] mb-1">Scope / Requirements</label>
                <textarea
                  rows={3}
                  value={newForm.scope}
                  onChange={(e) => setNewForm({ ...newForm, scope: e.target.value })}
                  placeholder="Details of the job or facility requirement..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#faf8fc] border border-slate-200 outline-none text-xs text-[#1d122b] resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#390066] hover:bg-[#260045] text-[#ff6b00] text-xs font-bold transition-all cursor-pointer shadow-xs"
                >
                  Save Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
