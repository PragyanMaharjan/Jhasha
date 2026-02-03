"use client";

import { useEffect, useState } from 'react';
import UserNavbar from '../../components/UserNavbar';

interface User {
  _id: string;
  fullName: string;
  email: string;
  mobile: string;
  profileImage: string;
  createdAt: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ fullName: '', email: '', mobile: '', password: '', image: null });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        setError('No authentication token found. Please log in.');
        return;
      }
      const res = await fetch('http://localhost:5000/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(`Failed to fetch profile: ${res.status} ${res.statusText} - ${errorData.message || ''}`);
      }
      const data = await res.json();
      setUser(data.user);
      setForm({ fullName: data.user.fullName, email: data.user.email, mobile: data.user.mobile, password: '', image: null });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: any) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError('');
    const formData = new FormData();
    formData.append('fullName', form.fullName);
    formData.append('email', form.email);
    formData.append('mobile', form.mobile);
    if (form.password) formData.append('password', form.password);
    if (form.image) formData.append('image', form.image);

    try {
      const token = localStorage.getItem('authToken');
      const res = await fetch(`http://localhost:5000/api/auth/${user?._id}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to update profile');
      }
      setEditing(false);
      fetchProfile();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error && !user) return <div>Error: {error}</div>;

  return (
    <div>
      <UserNavbar />
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">User Profile</h1>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        {user && (
          <div className="space-y-4">
            {user.profileImage && <img src={`http://localhost:5000${user.profileImage}`} alt="Profile" className="w-32 h-32 rounded-full" />}
            {!editing ? (
              <div>
                <p><strong>Name:</strong> {user.fullName}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Mobile:</strong> {user.mobile}</p>
                <p><strong>Signup Date:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
                <button onClick={() => setEditing(true)} className="bg-blue-500 text-white px-4 py-2 rounded mt-4">Edit Profile</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} className="border p-2 w-full" required />
                <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border p-2 w-full" required />
                <input name="mobile" placeholder="Mobile" value={form.mobile} onChange={handleChange} className="border p-2 w-full" required />
                <input name="password" placeholder="New Password (optional)" value={form.password} onChange={handleChange} className="border p-2 w-full" />
                <input name="image" type="file" onChange={handleChange} className="border p-2 w-full" />
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Save Changes</button>
                <button type="button" onClick={() => setEditing(false)} className="bg-gray-500 text-white px-4 py-2 rounded ml-2">Cancel</button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
