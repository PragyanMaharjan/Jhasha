"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

interface User {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  role: "user" | "admin";
  image?: string;
  createdAt: string;
}

export default function AdminUserViewPage() {
  const params = useParams();
  const userId = params?.id as string;
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (userId) {
      fetchUser();
    }
  }, [userId]);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("authToken");
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user");
      }

      const data = await response.json();
      setUser(data.data.user);
      setError(null);
    } catch (err) {
      setError("Failed to load user details");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-b from-gray-900 to-black p-6">
        <div className="max-w-2xl mx-auto text-center py-12">
          <p className="text-gray-400">Loading user details...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-linear-to-b from-gray-900 to-black p-6">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <Link href="/admin/users" className="text-orange-400 hover:text-orange-300">
              ← Back to Users
            </Link>
          </div>
          <div className="rounded-lg bg-red-500/20 border border-red-500/50 p-4">
            <p className="text-red-300">{error || "User not found"}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-900 to-black p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Link href="/admin/users" className="text-orange-400 hover:text-orange-300">
              ← Back to Users
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">User Details</h1>
          <p className="text-gray-400">View detailed information about {user.fullName}</p>
        </div>

        {/* User Card */}
        <div className="rounded-2xl border border-gray-700 bg-gray-800/40 backdrop-blur-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Image */}
            <div className="md:col-span-1 flex justify-center">
              {user.image ? (
                <img
                  src={`http://localhost:5000${user.image}`}
                  alt={user.fullName}
                  className="h-40 w-40 rounded-lg object-cover border border-gray-600 shadow-lg"
                />
              ) : (
                <div className="h-40 w-40 rounded-lg bg-gray-700 flex items-center justify-center border border-gray-600">
                  <span className="text-gray-500">No image</span>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="md:col-span-2 space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Full Name
                </label>
                <p className="text-xl font-semibold text-white">{user.fullName}</p>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Email
                </label>
                <p className="text-white">{user.email}</p>
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Mobile Number
                </label>
                <p className="text-white">{user.mobile}</p>
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Role
                </label>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                    user.role === "admin"
                      ? "bg-orange-500/20 text-orange-300"
                      : "bg-blue-500/20 text-blue-300"
                  }`}
                >
                  {user.role}
                </span>
              </div>

              {/* Created At */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Created At
                </label>
                <p className="text-gray-300">
                  {new Date(user.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Link
              href={`/admin/users/${user.id}/edit`}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg text-center transition"
            >
              Edit User
            </Link>
            <Link
              href="/admin/users"
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg text-center transition"
            >
              Back to Users
            </Link>
          </div>
        </div>

        {/* User ID */}
        <div className="mt-6 text-center text-sm text-gray-500">
          User ID: {user.id}
        </div>
      </div>
    </div>
  );
}
