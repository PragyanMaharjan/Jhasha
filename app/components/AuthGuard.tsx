"use client";
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function AuthGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);

  // Check authentication whenever pathname changes
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('authToken');
      if (token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          setRole(payload.role);
          setIsLoggedIn(true);
        } catch (err) {
          console.error('Token decode error:', err);
          setIsLoggedIn(false);
          setRole('');
        }
      } else {
        setIsLoggedIn(false);
        setRole('');
      }
      
      if (!initialized) {
        setLoading(false);
        setInitialized(true);
      }
    };
    
    checkAuth();
  }, [pathname, initialized]);

  useEffect(() => {
    // Wait for initial auth check
    if (loading) {
      return;
    }

    // Allow public access to auth pages
    const publicRoutes = ['/login', '/register', '/admin/login', '/forgot-password', '/reset-password'];
    if (publicRoutes.includes(pathname) || pathname === '/') {
      return;
    }

    // Protect admin routes
    if (pathname.startsWith('/admin') && (!isLoggedIn || role !== 'admin')) {
      console.log('Redirecting to admin login - not authenticated or not admin');
      router.replace('/admin/login');
      return;
    }
    
    // Protect user routes
    if (pathname.startsWith('/user') && !isLoggedIn) {
      console.log('Redirecting to login - user route not authenticated');
      router.replace('/login');
      return;
    }
    
    // Protect customer routes
    if (pathname.startsWith('/customer') && !isLoggedIn) {
      console.log('Redirecting to login - customer route not authenticated');
      router.replace('/login');
      return;
    }
  }, [pathname, isLoggedIn, role, router, loading]);

  if (loading) {
    return null;
  }

  return children;
}
