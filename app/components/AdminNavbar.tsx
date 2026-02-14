"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface User {
  fullName: string;
  profileImage: string;
}

export default function AdminNavbar() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('authToken');
      if (token) {
        try {
          const res = await fetch('http://localhost:5000/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.ok) {
            const data = await res.json();
            setUser(data.data?.user || data.user);
          }
        } catch (err) {
          console.error('Failed to fetch user', err);
        }
      }
    };
    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    window.location.href = '/admin/login';
  };

  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
      <div className="text-xl font-bold">Admin Panel</div>
      <div className="flex items-center space-x-4">
        {user && (
          <div className="flex items-center space-x-2">
            {user.profileImage && (
              <img src={`http://localhost:5000${user.profileImage}`} alt="Profile" className="w-8 h-8 rounded-full object-cover" />
            )}
            <span>{user.fullName}</span>
          </div>
        )}
        <Link href="/admin/users" className="hover:underline">User Panel</Link>
        <button onClick={handleLogout} className="hover:underline">Logout</button>
      </div>
    </nav>
  );
}
