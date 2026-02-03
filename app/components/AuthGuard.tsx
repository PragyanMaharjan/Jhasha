"use client";
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function AuthGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      // Decode token to get role (simple decode, in real app use jwt-decode library)
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setRole(payload.role);
        setIsLoggedIn(true);
      } catch (err) {
        setIsLoggedIn(false);
      }
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  useEffect(() => {
    if (pathname.startsWith('/admin') && (!isLoggedIn || role !== 'admin')) {
      router.replace('/auth/login');
    } else if (pathname.startsWith('/user') && !isLoggedIn) {
      router.replace('/auth/login');
    }
  }, [pathname, isLoggedIn, role, router]);

  return children;
}
