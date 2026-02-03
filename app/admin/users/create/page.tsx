"use client";

import { useState } from 'react';
import AdminNavbar from '../../../components/AdminNavbar';

export default function AdminUserCreatePage() {
  const [form, setForm] = useState({ fullName: '', email: '', mobile: '', password: '', role: 'user', image: null });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
    setSuccess('');
    const formData = new FormData();
    formData.append('fullName', form.fullName);
    formData.append('email', form.email);
    formData.append('mobile', form.mobile);
    formData.append('password', form.password);
    formData.append('role', form.role);
    if (form.image) formData.append('image', form.image);

    try {
      const token = localStorage.getItem('authToken');
      const res = await fetch('http://localhost:5000/api/admin/users', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to create user');
      }
      setSuccess('User created successfully');
      setForm({ fullName: '', email: '', mobile: '', password: '', role: 'user', image: null });
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div>
      <AdminNavbar />
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Create Admin User</h1>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        {success && <div className="text-green-500 mb-4">{success}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} className="border p-2 w-full" required />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border p-2 w-full" required />
          <input name="mobile" placeholder="Mobile" value={form.mobile} onChange={handleChange} className="border p-2 w-full" required />
          <input name="password" placeholder="Password" value={form.password} onChange={handleChange} className="border p-2 w-full" required />
          <select name="role" value={form.role} onChange={handleChange} className="border p-2 w-full">
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <input name="image" type="file" onChange={handleChange} className="border p-2 w-full" />
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Create User</button>
        </form>
      </div>
    </div>
  );
}
