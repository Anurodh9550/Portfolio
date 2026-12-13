'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Bell, User } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { logout } from '@/store/slices/authSlice';

export default function Navbar() {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((s: RootState) => s.auth);
  const hideNav = ['/login', '/signup'].includes(pathname);

  if (hideNav) return null;

  return (
    <nav className="fixed top-0 z-50 w-full bg-gradient-to-b from-black/80 to-transparent px-4 md:px-12 py-4 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-netflix-red text-2xl font-bold tracking-wider">
          STREAMVAULT
        </Link>
        <div className="hidden md:flex gap-6 text-sm">
          <Link href="/" className="hover:text-gray-300 transition">Home</Link>
          <Link href="/search" className="hover:text-gray-300 transition">Search</Link>
          {isAuthenticated && (
            <>
              <Link href="/watchlist" className="hover:text-gray-300 transition">My List</Link>
              <Link href="/plans" className="hover:text-gray-300 transition">Plans</Link>
            </>
          )}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Link href="/search"><Search className="w-5 h-5 hover:text-gray-300" /></Link>
        {isAuthenticated ? (
          <>
            <Bell className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
            <div className="relative group">
              <User className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
              <div className="absolute right-0 top-8 hidden group-hover:block bg-black/90 border border-gray-700 rounded min-w-[160px] py-2">
                <Link href="/profile" className="block px-4 py-2 hover:bg-gray-800 text-sm">Profile</Link>
                {user?.role !== 'subscriber' && (
                  <Link href="/plans" className="block px-4 py-2 hover:bg-gray-800 text-sm">Subscribe</Link>
                )}
                <button onClick={() => dispatch(logout())} className="block w-full text-left px-4 py-2 hover:bg-gray-800 text-sm">
                  Sign Out
                </button>
              </div>
            </div>
          </>
        ) : (
          <Link href="/login" className="bg-netflix-red px-4 py-1.5 rounded text-sm font-medium hover:bg-red-700 transition">
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
