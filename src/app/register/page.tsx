'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type Role = 'CITIZEN' | 'NGO';

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>('CITIZEN');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      setSuccess(data.message || 'Registration successful!');
      setTimeout(() => router.push('/login'), 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col">
      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#f9f6f5]/80 backdrop-blur-xl flex justify-between items-center px-6 py-4">
        <a href="/" className="text-2xl font-black text-[#2f2e2e] tracking-tighter">
          Bharat Kinetic
        </a>
        <div className="flex items-center gap-4">
          <span className="text-on-surface-variant font-body text-sm hidden md:block">Already a member?</span>
          <Link href="/login" className="bg-secondary-container text-on-secondary-container px-5 py-2 rounded-xl font-label font-bold text-sm transition-all duration-200 active:scale-95">
            Sign In
          </Link>
        </div>
      </nav>

      <main className="flex-grow flex flex-col md:flex-row pt-20">
        {/* Visual Side */}
        <section className="relative w-full md:w-1/2 lg:w-3/5 overflow-hidden flex items-center justify-center p-8 md:p-16 min-h-[400px]">
          <div className="absolute inset-0 z-0">
            <img className="w-full h-full object-cover" alt="Vibrant Indian community volunteering" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALF5mCR82mSfZZqEpTt06ZdB8sjwFT1Tqx0bfmlDJ3NgfPSr_2NBh-OUV_fOjz5D4as60fz_PN597WeAZTpqMFcj6DLrabOS85SH49zHw8ol-zNIWdHx7fYI5dAysSx3wa4FwT1JKJEIgffFcgAtcTYTRZYXDPiO7tQ8MMoKh8ETpI9PSAx8sle4vNX4L_K-Gi76KfGNJRSKQOHVmCw6k0uFvlq0O_NBzGSt7P-6MLU52-MupN94lb-tQEfMljUrFn2PCgMiCNKnE"/>
            <div className="absolute inset-0 bg-gradient-to-br from-tertiary/60 to-secondary/40 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          <div className="relative z-10 max-w-2xl text-on-primary">
            <span className="inline-block px-4 py-1.5 bg-primary text-on-primary rounded-full font-label text-xs font-bold tracking-widest uppercase mb-6">
              Join the Movement
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-extrabold tracking-tight mb-8 leading-[1.1]">
              Be the <span className="text-primary-container">Kinetic</span> Force.
            </h1>
            <p className="text-lg md:text-xl font-body leading-relaxed mb-12 opacity-90 max-w-xl">
              Every clean street, every cleared dump, every fixed road starts with one person choosing to act. That person is you.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-surface-container-lowest/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                <div className="text-2xl font-headline font-bold">245+</div>
                <div className="text-xs font-label uppercase tracking-wider opacity-70">Cities Active</div>
              </div>
              <div className="bg-surface-container-lowest/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                <div className="text-2xl font-headline font-bold">12K+</div>
                <div className="text-xs font-label uppercase tracking-wider opacity-70">Issues Resolved</div>
              </div>
              <div className="bg-surface-container-lowest/10 backdrop-blur-md p-4 rounded-xl border border-white/10 hidden lg:block">
                <div className="text-2xl font-headline font-bold">89%</div>
                <div className="text-xs font-label uppercase tracking-wider opacity-70">Success Rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* Registration Form Side */}
        <section className="w-full md:w-1/2 lg:w-2/5 bg-surface flex flex-col justify-center px-8 md:px-12 py-12 md:py-16">
          <div className="max-w-md w-full mx-auto">
            <div className="mb-10">
              <h2 className="text-3xl font-headline font-bold text-on-surface mb-2">Create Account</h2>
              <p className="text-on-surface-variant font-body">Select your role and start your civic journey.</p>
            </div>

            {/* Role Selector */}
            <div className="flex gap-2 p-1 bg-surface-container-low rounded-xl mb-8">
              {(['CITIZEN', 'NGO'] as Role[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 text-sm font-label font-bold rounded-lg transition-all duration-200 ${
                    role === r ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high/50'
                  }`}
                >
                  {r === 'CITIZEN' ? 'Citizen' : 'NGO'}
                </button>
              ))}
            </div>

            {/* ── Google OAuth Button ── */}
            <a
              href={`/api/auth/google?role=${role}`}
              className="w-full flex items-center justify-center gap-3 py-3.5 px-4 border border-outline-variant/30 rounded-xl hover:bg-surface-container-low transition-all duration-200 active:scale-[0.98] mb-4 group"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span className="text-sm font-label font-bold text-on-surface">Continue with Google</span>
            </a>

            {/* Divider */}
            <div className="relative flex items-center my-6">
              <div className="flex-grow h-px bg-outline-variant/30"></div>
              <span className="px-4 text-xs font-label font-bold uppercase tracking-widest text-outline-variant bg-surface">Or register with email</span>
              <div className="flex-grow h-px bg-outline-variant/30"></div>
            </div>

            {/* Registration Form */}
            <form className="space-y-6" onSubmit={handleRegister}>
              <div>
                <label className="block text-xs font-label font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                  {role === 'NGO' ? 'Organization Name' : 'Full Name'}
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">person</span>
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 font-body text-on-surface transition-all"
                    placeholder={role === 'NGO' ? 'Organization name' : 'Your full name'}
                    type="text"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-label font-bold uppercase tracking-wider text-on-surface-variant mb-2">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">mail</span>
                  <input
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 font-body text-on-surface transition-all"
                    placeholder="you@example.com"
                    type="email"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-label font-bold uppercase tracking-wider text-on-surface-variant mb-2">Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">lock</span>
                  <input
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 font-body text-on-surface transition-all"
                    placeholder="Min. 6 characters"
                    type="password"
                    minLength={8}
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="bg-error-container/10 text-error text-sm font-bold p-3 rounded-xl border border-error/20">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-tertiary-container/20 text-tertiary text-sm font-bold p-3 rounded-xl border border-tertiary/20">
                  {success}
                </div>
              )}

              <button
                disabled={loading}
                className="w-full py-4 bg-gradient-to-tr from-primary to-primary-container text-on-primary font-headline font-extrabold text-lg rounded-xl shadow-[0px_20px_40px_rgba(171,45,0,0.15)] hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                type="submit"
              >
                {loading ? 'Creating Account...' : 'Join the Movement'}
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-on-surface-variant font-body">
              Already have an account?{' '}
              <Link href="/login" className="text-secondary font-bold hover:underline transition-colors">
                Sign In
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full bg-[#f9f6f5] py-8 px-12 mt-auto border-t border-[#dfdcdc]/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
          © 2026 Bharat Kinetic. Powering the Kinetic Assemblage.
        </span>
        <div className="flex gap-6">
          <a className="font-label text-xs uppercase tracking-widest text-on-surface-variant hover:underline hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <a className="font-label text-xs uppercase tracking-widest text-on-surface-variant hover:underline hover:text-primary transition-colors" href="#">Contact</a>
        </div>
      </footer>
    </div>
  );
}
