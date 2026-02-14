"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [adminProfile, setAdminProfile] = useState({
    fullName: "Admin User",
    mobile: "1234567890",
    email: "admin@jhasha.com",
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editFormData, setEditFormData] = useState(adminProfile);
  const [savingProfile, setSavingProfile] = useState(false);

  const handleSaveProfile = async () => {
    setSavingProfile(true);
    try {
      const token = localStorage.getItem("authToken");
      const userId = token ? JSON.parse(atob(token.split(".")[1])).id : null;

      if (!userId) {
        alert("Unable to identify user");
        return;
      }

      const response = await fetch(`http://localhost:5000/api/auth/${userId}`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editFormData),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || "Failed to update profile");
      }

      setAdminProfile(editFormData);
      setIsEditingProfile(false);
      alert("Profile updated successfully!");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to save profile");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleCancelEdit = () => {
    setEditFormData(adminProfile);
    setIsEditingProfile(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");
    router.push("/admin/login");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-linear-to-b from-white to-gray-50 shadow-xl border-r border-gray-200">
        {/* Logo */}
        <div className="p-6 border-b bg-linear-to-r from-orange-50 to-amber-50">
          <h1 className="text-2xl font-bold bg-linear-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">Jhasha</h1>
          <p className="text-xs text-gray-600 mt-1 font-medium">Restaurant Admin</p>
        </div>

        {/* Menu Items */}
        <nav className="p-3 flex-1 overflow-y-auto">
          <div className="space-y-1">
            <button
              onClick={() => setActiveMenu("dashboard")}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition duration-200 ${
                activeMenu === "dashboard"
                  ? "bg-linear-to-r from-orange-100 to-amber-100 text-orange-700 font-semibold shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>📊</span>
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveMenu("orders")}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition duration-200 ${
                activeMenu === "orders"
                  ? "bg-linear-to-r from-orange-100 to-amber-100 text-orange-700 font-semibold shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>📋</span>
              <span>Order List</span>
            </button>

            <button
              onClick={() => setActiveMenu("analytics")}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition duration-200 ${
                activeMenu === "analytics"
                  ? "bg-linear-to-r from-orange-100 to-amber-100 text-orange-700 font-semibold shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>📈</span>
              <span>Analytics</span>
            </button>

            <button
              onClick={() => setActiveMenu("users")}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition duration-200 ${
                activeMenu === "users"
                  ? "bg-linear-to-r from-orange-100 to-amber-100 text-orange-700 font-semibold shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>👥</span>
              <span>Users</span>
            </button>

            <button
              onClick={() => setActiveMenu("reviews")}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition duration-200 ${
                activeMenu === "reviews"
                  ? "bg-linear-to-r from-orange-100 to-amber-100 text-orange-700 font-semibold shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>⭐</span>
              <span>Reviews</span>
            </button>

            <button
              onClick={() => setActiveMenu("funds")}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition duration-200 ${
                activeMenu === "funds"
                  ? "bg-linear-to-r from-orange-100 to-amber-100 text-orange-700 font-semibold shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>💰</span>
              <span>Funds</span>
            </button>

            <button
              onClick={() => setActiveMenu("profile")}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition duration-200 ${
                activeMenu === "profile"
                  ? "bg-linear-to-r from-orange-100 to-amber-100 text-orange-700 font-semibold shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>👤</span>
              <span>Profile</span>
            </button>
          </div>
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t mt-auto">
          <button
            onClick={handleLogout}
            className="w-full bg-linear-to-r from-red-500 to-red-600 text-white py-2.5 rounded-lg hover:shadow-lg transition duration-200 font-semibold"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-gray-50">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-5 flex items-center justify-between shadow-sm sticky top-0 z-10">
          <h2 className="text-2xl font-bold text-gray-800">
            {activeMenu === "dashboard" && "Dashboard"}
            {activeMenu === "orders" && "Order List"}
            {activeMenu === "analytics" && "Analytics"}
            {activeMenu === "users" && "User Management"}
            {activeMenu === "reviews" && "Customer Reviews"}
            {activeMenu === "funds" && "Funds Management"}
            {activeMenu === "profile" && "Admin Profile"}
          </h2>
          <input
            type="text"
            placeholder="Search..."
            className="px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Dashboard Content */}
        <div className="p-8">
          {activeMenu === "dashboard" && (
            <>
          {/* Top Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition duration-200">
              <p className="text-gray-600 text-xs font-semibold mb-2 uppercase tracking-wider">
                Total Orders
              </p>
              <p className="text-4xl font-bold text-orange-600">1,245</p>
              <p className="text-xs text-green-600 mt-3 font-medium">
                ↑ 12% from last month
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition duration-200">
              <p className="text-gray-600 text-xs font-semibold mb-2 uppercase tracking-wider">
                Total Revenue
              </p>
              <p className="text-4xl font-bold text-blue-600">₹3,24,500</p>
              <p className="text-xs text-green-600 mt-3 font-medium">
                ↑ 8% from last month
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition duration-200">
              <p className="text-gray-600 text-xs font-semibold mb-2 uppercase tracking-wider">
                Active Users
              </p>
              <p className="text-4xl font-bold text-purple-600">342</p>
              <p className="text-xs text-green-600 mt-3 font-medium">
                ↑ 5% from last month
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition duration-200">
              <p className="text-gray-600 text-xs font-semibold mb-2 uppercase tracking-wider">
                Avg Rating
              </p>
              <p className="text-4xl font-bold text-yellow-600">4.8</p>
              <p className="text-xs text-green-600 mt-3 font-medium">
                ↑ Excellent feedback
              </p>
            </div>
          </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Company Growth Chart */}
                <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">
                    Company Growth
                  </h3>
                  <div className="h-64 flex items-end justify-around gap-3">
                    {[
                      { label: "2016", values: [20, 30, 25, 15] },
                      { label: "2017", values: [25, 35, 30, 20] },
                      { label: "2018", values: [30, 40, 35, 25] },
                      { label: "2019", values: [35, 45, 40, 30] },
                    ].map((year) => (
                      <div key={year.label} className="flex flex-col items-center">
                        <div className="flex gap-1 items-end h-48">
                          <div
                            className="w-4 bg-linear-to-t from-orange-500 to-orange-400"
                            style={{
                              height: `${year.values[0] * 2}px`,
                            }}
                          />
                          <div
                            className="w-4 bg-linear-to-t from-teal-500 to-teal-400"
                            style={{
                              height: `${year.values[1] * 2}px`,
                            }}
                          />
                          <div
                            className="w-4 bg-linear-to-t from-green-500 to-green-400"
                            style={{
                              height: `${year.values[2] * 2}px`,
                            }}
                          />
                          <div
                            className="w-4 bg-linear-to-t from-blue-500 to-blue-400"
                            style={{
                              height: `${year.values[3] * 2}px`,
                            }}
                          />
                        </div>
                        <p className="mt-2 text-sm text-gray-600">{year.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-4 justify-center text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-orange-500 rounded-full" />
                      <span>Paris</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-teal-500 rounded-full" />
                      <span>Bangkok</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span>San Francisco</span>
                    </div>
                  </div>
                </div>

                {/* Statistics Donut Chart */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">
                    Statistics
                  </h3>
                  <div className="flex flex-col items-center justify-center h-64">
                    <svg viewBox="0 0 100 100" className="w-40 h-40">
                      {/* Donut segments */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#f97316"
                        strokeWidth="10"
                        strokeDasharray="62.8 314"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#ec4899"
                        strokeWidth="10"
                        strokeDasharray="62.8 314"
                        strokeDashoffset="-62.8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="10"
                        strokeDasharray="47.1 314"
                        strokeDashoffset="-125.6"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#8b5cf6"
                        strokeWidth="10"
                        strokeDasharray="47.1 314"
                        strokeDashoffset="-172.7"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="10"
                        strokeDasharray="94.2 314"
                        strokeDashoffset="-219.8"
                      />
                      {/* Center circle */}
                      <circle cx="50" cy="50" r="25" fill="white" />
                    </svg>
                  </div>
                  <div className="mt-4 space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-orange-500 rounded-full" />
                        <span>NYC</span>
                      </div>
                      <span className="font-bold">20%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-pink-500 rounded-full" />
                        <span>FAD/Growth LLC</span>
                      </div>
                      <span className="font-bold">20%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-cyan-500 rounded-full" />
                        <span>KLM</span>
                      </div>
                      <span className="font-bold">15%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full" />
                        <span>Aerofix</span>
                      </div>
                      <span className="font-bold">15%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                        <span>American Express</span>
                      </div>
                      <span className="font-bold">30%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Absent Employee Section */}
              <div className="mt-6 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-6">
                  Absent Employee
                </h3>
                <div className="h-32 flex items-center justify-center">
                  <p className="text-gray-600 text-center font-medium">No data assigned</p>
                </div>
              </div>
            </>
          )}

          {activeMenu === "orders" && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Recent Orders
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b bg-gray-50">
                    <tr>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Order ID
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Customer
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Amount
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        id: "#001",
                        customer: "John Doe",
                        amount: "₹450",
                        status: "Delivered",
                        date: "2026-01-18",
                      },
                      {
                        id: "#002",
                        customer: "Jane Smith",
                        amount: "₹680",
                        status: "Processing",
                        date: "2026-01-18",
                      },
                      {
                        id: "#003",
                        customer: "Mike Johnson",
                        amount: "₹320",
                        status: "Pending",
                        date: "2026-01-17",
                      },
                    ].map((order) => (
                      <tr key={order.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-800">{order.id}</td>
                        <td className="py-3 px-4 text-gray-800">
                          {order.customer}
                        </td>
                        <td className="py-3 px-4 font-bold text-orange-600">
                          {order.amount}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              order.status === "Delivered"
                                ? "bg-green-100 text-green-700"
                                : order.status === "Processing"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeMenu === "analytics" && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Analytics & Insights
              </h3>
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg font-medium">
                  Detailed analytics coming soon...
                </p>
              </div>
            </div>
          )}

          {activeMenu === "employees" && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Employee Management
              </h3>
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg font-medium">
                  Employee management system coming soon...
                </p>
              </div>
            </div>
          )}

          {activeMenu === "reviews" && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Customer Reviews
              </h3>
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg font-medium">Reviews and ratings coming soon...</p>
              </div>
            </div>
          )}

          {activeMenu === "funds" && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Funds Management
              </h3>
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg font-medium">Funds management coming soon...</p>
              </div>
            </div>
          )}

          {activeMenu === "profile" && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Admin Profile
              </h3>
              <div className="max-w-2xl">
                {/* Profile Header */}
                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                  <div className="w-20 h-20 bg-linear-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                    A
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{adminProfile.fullName}</h2>
                    <p className="text-gray-600 mt-1">Administrator</p>
                    <p className="text-gray-500 text-sm mt-2">{adminProfile.email}</p>
                  </div>
                </div>

                {/* Form Section */}
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={editFormData.fullName}
                        onChange={(e) => setEditFormData({...editFormData, fullName: e.target.value})}
                        disabled={!isEditingProfile}
                        className={`w-full px-4 py-3 border rounded-lg font-medium focus:outline-none transition ${
                          isEditingProfile
                            ? "border-orange-400 bg-white text-gray-900 focus:ring-2 focus:ring-orange-400"
                            : "border-gray-300 bg-gray-50 text-gray-700 cursor-not-allowed"
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Mobile Number
                      </label>
                      <input
                        type="text"
                        value={editFormData.mobile}
                        onChange={(e) => setEditFormData({...editFormData, mobile: e.target.value})}
                        disabled={!isEditingProfile}
                        className={`w-full px-4 py-3 border rounded-lg font-medium focus:outline-none transition ${
                          isEditingProfile
                            ? "border-orange-400 bg-white text-gray-900 focus:ring-2 focus:ring-orange-400"
                            : "border-gray-300 bg-gray-50 text-gray-700 cursor-not-allowed"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={editFormData.email}
                      onChange={(e) => setEditFormData({...editFormData, email: e.target.value})}
                      disabled={!isEditingProfile}
                      className={`w-full px-4 py-3 border rounded-lg font-medium focus:outline-none transition ${
                        isEditingProfile
                          ? "border-orange-400 bg-white text-gray-900 focus:ring-2 focus:ring-orange-400"
                          : "border-gray-300 bg-gray-50 text-gray-700 cursor-not-allowed"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Role
                    </label>
                    <input
                      type="text"
                      value="Administrator"
                      disabled
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 font-medium cursor-not-allowed focus:outline-none transition"
                    />
                  </div>

                  <div className="pt-6 border-t border-gray-200 flex gap-4">
                    {!isEditingProfile ? (
                      <button
                        onClick={() => {
                          setEditFormData(adminProfile);
                          setIsEditingProfile(true);
                        }}
                        className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition shadow-sm"
                      >
                        Edit Profile
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={handleSaveProfile}
                          disabled={savingProfile}
                          className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition shadow-sm disabled:opacity-50"
                        >
                          {savingProfile ? "Saving..." : "Save Changes"}
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          disabled={savingProfile}
                          className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-8 rounded-lg transition shadow-sm disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeMenu === "users" && <AdminUsersPanel />}
        </div>
      </div>
    </div>
  );
}

interface User {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  role: "user" | "admin";
  image?: string;
  createdAt: string;
}

function AdminUsersPanel() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const limit = 10;
  
  // Modal states
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  
  // Form states
  const [editFormData, setEditFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    role: "user" as "user" | "admin",
  });
  const [createFormData, setCreateFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    role: "user" as "user" | "admin",
  });
  const [editImage, setEditImage] = useState<File | null>(null);
  const [createImage, setCreateImage] = useState<File | null>(null);
  const [editImagePreview, setEditImagePreview] = useState<string | null>(null);
  const [createImagePreview, setCreateImagePreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, [currentPage]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("authToken");

      const response = await fetch(`http://localhost:5000/api/admin/users?page=${currentPage}&limit=${limit}`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();
      setUsers(data.data.users || []);
      setTotalPages(data.data.pagination.pages);
      setTotalUsers(data.data.pagination.total);
      setError(null);
    } catch (err) {
      setError("Failed to load users");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setShowViewModal(true);
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setEditFormData({
      fullName: user.fullName,
      email: user.email,
      mobile: user.mobile,
      password: "",
      role: user.role,
    });
    if (user.image) {
      setEditImagePreview(`http://localhost:5000${user.image}`);
    } else {
      setEditImagePreview(null);
    }
    setEditImage(null);
    setShowEditModal(true);
  };

  const handleEditImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setEditImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCreateImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setCreateImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;

    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("fullName", editFormData.fullName);
      formData.append("email", editFormData.email);
      formData.append("mobile", editFormData.mobile);
      formData.append("role", editFormData.role);
      if (editFormData.password) {
        formData.append("password", editFormData.password);
      }
      if (editImage) {
        formData.append("image", editImage);
      }

      const token = localStorage.getItem("authToken");
      const response = await fetch(`http://localhost:5000/api/admin/users/${selectedUser.id}`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to update user");
        setSaving(false);
        return;
      }

      // Update user in list
      setUsers(users.map(u => u.id === selectedUser.id ? data.data.user : u));
      setShowEditModal(false);
      setSelectedUser(null);
      setEditImage(null);
      setEditImagePreview(null);
      alert("User updated successfully!");
    } catch (err) {
      alert("Failed to update user");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();

    if (createFormData.password !== createFormData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("fullName", createFormData.fullName);
      formData.append("email", createFormData.email);
      formData.append("mobile", createFormData.mobile);
      formData.append("password", createFormData.password);
      formData.append("role", createFormData.role);
      if (createImage) {
        formData.append("image", createImage);
      }

      const token = localStorage.getItem("authToken");
      const response = await fetch("http://localhost:5000/api/admin/users", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to create user");
        setSaving(false);
        return;
      }

      setUsers([...users, data.data.user]);
      setShowCreateModal(false);
      setCreateFormData({
        fullName: "",
        email: "",
        mobile: "",
        password: "",
        confirmPassword: "",
        role: "user",
      });
      setCreateImage(null);
      setCreateImagePreview(null);
      alert("User created successfully!");
    } catch (err) {
      alert("Failed to create user");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      const token = localStorage.getItem("authToken");

      const response = await fetch(`http://localhost:5000/api/admin/users/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete user");
      }

      setUsers(users.filter(user => user.id !== id));
      alert("User deleted successfully!");
    } catch (err) {
      alert("Failed to delete user");
      console.error(err);
    }
  };

  const filteredUsers = users.filter(user =>
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.mobile.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Search and Create Button */}
      <div className="flex gap-4 items-center justify-between">
        <input
          type="text"
          placeholder="Search users by name, email, or mobile..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-lg transition"
        >
          + Create User
        </button>
      </div>

      {/* Users Table */}
      {loading ? (
        <div className="text-center py-8 text-gray-600">Loading users...</div>
      ) : error ? (
        <div className="text-center py-8 text-red-600">{error}</div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Photo</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Mobile</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Role</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm">
                    {user.image ? (
                      <img
                        src={`http://localhost:5000${user.image}`}
                        alt={user.fullName}
                        className="h-12 w-12 rounded-lg object-cover border border-gray-200"
                      />
                    ) : (
                      <div className="h-12 w-12 rounded-lg bg-gray-200 flex items-center justify-center border border-gray-300 text-gray-600 text-xs font-semibold">
                        {user.fullName.charAt(0)}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{user.fullName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.mobile}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      user.role === "admin"
                        ? "bg-orange-100 text-orange-800"
                        : "bg-green-100 text-green-800"
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleViewUser(user)}
                        className="text-blue-600 hover:text-blue-800 text-xs font-semibold"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleEditUser(user)}
                        className="text-green-600 hover:text-green-800 text-xs font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="text-red-600 hover:text-red-800 text-xs font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <div className="text-center py-8 text-gray-600">No users found</div>
          )}
        </div>
      )}

      {/* Pagination Controls */}
      {!loading && totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between bg-white rounded-lg p-4 shadow-sm border border-gray-200">
          <div className="text-gray-600 text-sm">
            Showing page {currentPage} of {totalPages} ({totalUsers} total users)
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
            >
              Previous
            </button>
            
            {/* Page Numbers */}
            <div className="flex gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-2 rounded-lg transition font-medium ${
                      currentPage === pageNum
                        ? "bg-orange-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* View User Modal */}
      {showViewModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowViewModal(false)}>
          <div className="bg-white rounded-xl p-8 max-w-2xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-gray-900">User Details</h3>
              <button
                onClick={() => setShowViewModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Image */}
              <div className="md:col-span-1 flex justify-center">
                {selectedUser.image ? (
                  <img
                    src={`http://localhost:5000${selectedUser.image}`}
                    alt={selectedUser.fullName}
                    className="h-32 w-32 rounded-lg object-cover border border-gray-300"
                  />
                ) : (
                  <div className="h-32 w-32 rounded-lg bg-gray-200 flex items-center justify-center border border-gray-300">
                    <span className="text-4xl text-gray-500">{selectedUser.fullName.charAt(0)}</span>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="md:col-span-2 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Full Name</label>
                  <p className="text-lg font-semibold text-gray-900">{selectedUser.fullName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Email</label>
                  <p className="text-gray-900">{selectedUser.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Mobile</label>
                  <p className="text-gray-900">{selectedUser.mobile}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Role</label>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    selectedUser.role === "admin"
                      ? "bg-orange-100 text-orange-800"
                      : "bg-green-100 text-green-800"
                  }`}>
                    {selectedUser.role}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Created At</label>
                  <p className="text-gray-900">
                    {new Date(selectedUser.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-4">
              <button
                onClick={() => {
                  setShowViewModal(false);
                  handleEditUser(selectedUser);
                }}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                Edit User
              </button>
              <button
                onClick={() => setShowViewModal(false)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-lg transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl p-8 max-w-2xl w-full mx-4 my-8">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Edit User</h3>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedUser(null);
                  setEditImage(null);
                  setEditImagePreview(null);
                }}
                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">User Image</label>
                <div className="flex gap-4 items-center">
                  {editImagePreview && (
                    <div className="relative">
                      <img
                        src={editImagePreview}
                        alt="Preview"
                        className="h-20 w-20 rounded-lg object-cover border border-gray-300"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setEditImage(null);
                          setEditImagePreview(null);
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold"
                      >
                        ×
                      </button>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleEditImageChange}
                    className="flex-1 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-orange-500 file:text-white hover:file:bg-orange-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={editFormData.fullName}
                  onChange={(e) => setEditFormData({...editFormData, fullName: e.target.value})}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={editFormData.email}
                  onChange={(e) => setEditFormData({...editFormData, email: e.target.value})}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mobile</label>
                <input
                  type="tel"
                  value={editFormData.mobile}
                  onChange={(e) => setEditFormData({...editFormData, mobile: e.target.value.replace(/\D/g, "").slice(0, 10)})}
                  required
                  maxLength={10}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password (Leave empty to keep current)</label>
                <input
                  type="password"
                  value={editFormData.password}
                  onChange={(e) => setEditFormData({...editFormData, password: e.target.value})}
                  placeholder="New password (optional)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder:text-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select
                  value={editFormData.role}
                  onChange={(e) => setEditFormData({...editFormData, role: e.target.value as "user" | "admin"})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedUser(null);
                    setEditImage(null);
                    setEditImagePreview(null);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 disabled:bg-gray-400 transition"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create User Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl p-8 max-w-2xl w-full mx-4 my-8">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Create New User</h3>
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setCreateFormData({
                    fullName: "",
                    email: "",
                    mobile: "",
                    password: "",
                    confirmPassword: "",
                    role: "user",
                  });
                  setCreateImage(null);
                  setCreateImagePreview(null);
                }}
                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">User Image</label>
                <div className="flex gap-4 items-center">
                  {createImagePreview && (
                    <div className="relative">
                      <img
                        src={createImagePreview}
                        alt="Preview"
                        className="h-20 w-20 rounded-lg object-cover border border-gray-300"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setCreateImage(null);
                          setCreateImagePreview(null);
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold"
                      >
                        ×
                      </button>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCreateImageChange}
                    className="flex-1 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-orange-500 file:text-white hover:file:bg-orange-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={createFormData.fullName}
                  onChange={(e) => setCreateFormData({...createFormData, fullName: e.target.value})}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={createFormData.email}
                  onChange={(e) => setCreateFormData({...createFormData, email: e.target.value})}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mobile</label>
                <input
                  type="tel"
                  value={createFormData.mobile}
                  onChange={(e) => setCreateFormData({...createFormData, mobile: e.target.value.replace(/\D/g, "").slice(0, 10)})}
                  required
                  maxLength={10}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={createFormData.password}
                  onChange={(e) => setCreateFormData({...createFormData, password: e.target.value})}
                  required
                  minLength={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={createFormData.confirmPassword}
                  onChange={(e) => setCreateFormData({...createFormData, confirmPassword: e.target.value})}
                  required
                  minLength={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select
                  value={createFormData.role}
                  onChange={(e) => setCreateFormData({...createFormData, role: e.target.value as "user" | "admin"})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateModal(false);
                    setCreateFormData({
                      fullName: "",
                      email: "",
                      mobile: "",
                      password: "",
                      confirmPassword: "",
                      role: "user",
                    });
                    setCreateImage(null);
                    setCreateImagePreview(null);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 disabled:bg-gray-400 transition"
                >
                  {saving ? "Creating..." : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
