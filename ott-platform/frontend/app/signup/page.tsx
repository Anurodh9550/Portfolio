'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import api from '@/lib/api';
import { setUser } from '@/store/slices/authSlice';

export default function SignupPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [form, setForm] = useState({ email: '', password: '', full_name: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/register/', form);
      localStorage.setItem('access_token', data.tokens.access);
      localStorage.setItem('refresh_token', data.tokens.refresh);
      dispatch(setUser(data.user));
      router.push('/plans');
    } catch {
      setError('Registration failed. Email may already exist.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-netflix-dark px-4">
      <div className="w-full max-w-md bg-black/75 p-8 md:p-12 rounded">
        <h1 className="text-3xl font-bold mb-8">Sign Up</h1>
        {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text" placeholder="Full Name"
            value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            className="w-full bg-gray-800 rounded px-4 py-3 outline-none focus:ring-2 focus:ring-netflix-red"
          />
          <input
            type="email" placeholder="Email" required
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-gray-800 rounded px-4 py-3 outline-none focus:ring-2 focus:ring-netflix-red"
          />
          <input
            type="password" placeholder="Password (min 8 chars)" required minLength={8}
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full bg-gray-800 rounded px-4 py-3 outline-none focus:ring-2 focus:ring-netflix-red"
          />
          <button
            type="submit" disabled={loading}
            className="w-full bg-netflix-red py-3 rounded font-semibold hover:bg-red-700 transition disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>
        <p className="mt-6 text-gray-400 text-sm">
          Already have an account?{' '}
          <Link href="/login" className="text-white hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
