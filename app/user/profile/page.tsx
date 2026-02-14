"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface User {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  image?: string;
  role: string;
  createdAt: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("authToken");

      if (!token) {
        setError("No authentication token found. Please log in.");
        setLoading(false);
        return;
      }

      // Fetch user details using the new /api/auth/me endpoint
      try {
        const response = await fetch(`http://localhost:5000/api/auth/me`, {
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `Failed to fetch profile (${response.status})`);
        }

        const data = await response.json();
        const fetchedUser = data.data?.user;

        if (!fetchedUser) {
          throw new Error("User data not found in response");
        }

        setUser(fetchedUser);

        // Set form values
        setFullName(fetchedUser.fullName);
        setEmail(fetchedUser.email);
        setMobile(fetchedUser.mobile);
        if (fetchedUser.image) {
          setImagePreview(`http://localhost:5000${fetchedUser.image}`);
        }
        setError(null);
      } catch (decodeError) {
        const errorMsg = decodeError instanceof Error ? decodeError.message : "Failed to fetch profile";
        setError(`Error: ${errorMsg}`);
        console.error("Profile fetch error:", decodeError);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to load profile";
      setError(errorMsg);
      console.error("Error fetching profile:", err);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) newErrors.fullName = "Full name is required";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Invalid email format";

    if (!mobile.trim()) newErrors.mobile = "Mobile number is required";
    else if (!/^\d{10}$/.test(mobile)) newErrors.mobile = "Mobile number must be 10 digits";

    if (password && password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors);
      setSaving(false);
      return;
    }

    setFormErrors({});

    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("mobile", mobile);
      if (password) {
        formData.append("password", password);
      }
      if (image) {
        formData.append("image", image);
      }

      const token = localStorage.getItem("authToken");
      const response = await fetch(`http://localhost:5000/api/auth/${user?.id}`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to update profile");
        setSaving(false);
        return;
      }

      // Success
      setEditing(false);
      fetchProfile();
    } catch (err) {
      setError("Failed to connect to server");
      console.error(err);
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-b from-gray-900 to-black p-6">
        <div className="max-w-2xl mx-auto text-center py-12">
          <p className="text-gray-400">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="min-h-screen bg-linear-to-b from-gray-900 to-black p-6">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-lg bg-red-500/20 border border-red-500/50 p-4 mb-4">
            <p className="text-red-300">{error}</p>
          </div>
          <Link
            href="/login"
            className="text-orange-400 hover:text-orange-300"
          >
            ← Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-900 to-black p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition flex items-center gap-2"
            >
              ← Back
            </button>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">My Profile</h1>
              <p className="text-gray-400">Manage your account information</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            Logout
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-lg bg-red-500/20 border border-red-500/50 p-4">
            <p className="text-sm text-red-300">{error}</p>
          </div>
        )}

        {!editing ? (
          // View Mode
          <div className="rounded-2xl border border-gray-700 bg-gray-800/40 backdrop-blur-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Image */}
              <div className="md:col-span-1 flex justify-center">
                {user?.image ? (
                  <img
                    src={`http://localhost:5000${user.image}`}
                    alt={user?.fullName}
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
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Full Name
                  </label>
                  <p className="text-xl font-semibold text-white">{user?.fullName}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Email
                  </label>
                  <p className="text-white">{user?.email}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Mobile Number
                  </label>
                  <p className="text-white">{user?.mobile}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Role
                  </label>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      user?.role === "admin"
                        ? "bg-orange-500/20 text-orange-300"
                        : "bg-blue-500/20 text-blue-300"
                    }`}
                  >
                    {user?.role}
                  </span>
                </div>

                {user?.createdAt && (
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">
                      Member Since
                    </label>
                    <p className="text-gray-300">
                      {new Date(user.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setEditing(true)}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition"
            >
              Edit Profile
            </button>
          </div>
        ) : (
          // Edit Mode
          <div className="rounded-2xl border border-gray-700 bg-gray-800/40 backdrop-blur-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Image Upload Section */}
              <div>
                <label className="block text-lg font-semibold text-white mb-4">
                  Profile Photo
                </label>
                <div className="space-y-4">
                  {/* Image Preview */}
                  <div className="flex justify-center">
                    {imagePreview ? (
                      <div className="relative inline-block">
                        <img
                          src={imagePreview}
                          alt="Profile Preview"
                          className="h-48 w-48 rounded-xl object-cover border-2 border-orange-500 shadow-2xl"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setImage(null);
                            setImagePreview(null);
                          }}
                          className="absolute -top-3 -right-3 bg-red-500 hover:bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold shadow-lg transition"
                          title="Remove photo"
                        >
                          ×
                        </button>
                      </div>
                    ) : (
                      <div className="h-48 w-48 rounded-xl bg-gray-700 flex items-center justify-center border-2 border-dashed border-gray-600 shadow-lg">
                        <div className="text-center">
                          <span className="text-4xl mb-2 block">📷</span>
                          <span className="text-gray-400">No photo yet</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* File Input */}
                  <div>
                    <label className="block text-center">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                      <div className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg cursor-pointer transition inline-block w-full text-center">
                        Choose Photo
                      </div>
                    </label>
                  </div>

                  <p className="text-xs text-gray-400 text-center">
                    Supported formats: JPEG, PNG, GIF, WebP (Max 5MB)
                  </p>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full rounded-lg border border-gray-600 bg-gray-900/50 px-4 py-2 text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-400/20"
                />
                {formErrors.fullName && (
                  <p className="mt-1 text-sm text-red-400">{formErrors.fullName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full rounded-lg border border-gray-600 bg-gray-900/50 px-4 py-2 text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-400/20"
                />
                {formErrors.email && (
                  <p className="mt-1 text-sm text-red-400">{formErrors.email}</p>
                )}
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="9841234567"
                  className="w-full rounded-lg border border-gray-600 bg-gray-900/50 px-4 py-2 text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-400/20"
                />
                {formErrors.mobile && (
                  <p className="mt-1 text-sm text-red-400">{formErrors.mobile}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Password (Leave empty to keep current)
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="New password (optional)"
                  className="w-full rounded-lg border border-gray-600 bg-gray-900/50 px-4 py-2 text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-400/20"
                />
                {formErrors.password && (
                  <p className="mt-1 text-sm text-red-400">{formErrors.password}</p>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(false);
                    setPassword("");
                    setImage(null);
                    // Reset to original values
                    if (user) {
                      setFullName(user.fullName);
                      setEmail(user.email);
                      setMobile(user.mobile);
                      setImagePreview(user.image ? `http://localhost:5000${user.image}` : null);
                    }
                  }}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
