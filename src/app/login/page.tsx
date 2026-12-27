'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<'citizen' | 'ngo' | 'admin'>('citizen');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Check for OAuth error redirects
  useEffect(() => {
    const oauthError = searchParams.get('error');
    if (oauthError) {
      const registeredRole = searchParams.get('role');
      const errorMessages: Record<string, string> = {
        access_denied: 'Google sign-in was cancelled.',
        oauth_failed: 'Google sign-in failed. Please try again.',
        oauth_init_failed: 'Could not connect to Google. Please try again.',
        unverified_email: 'Your Google email is not verified.',
        invalid_role: 'Invalid portal selected. Please choose Citizen or NGO for Google sign-in.',
        role_mismatch: registeredRole
          ? `This email is already registered as ${registeredRole}. Please use that portal.`
          : 'This email is already registered with a different role. Please use the correct portal.',
      };
      setError(errorMessages[oauthError] || 'Authentication failed');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const roleMap: Record<string, string> = { citizen: 'CITIZEN', ngo: 'NGO', admin: 'ADMIN' };
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, requestedRole: roleMap[role] }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }
      const redirectTo =
        typeof data?.redirectTo === 'string' && data.redirectTo.startsWith('/dashboard')
          ? data.redirectTo
          : '/dashboard';

      // Force a full navigation so the fresh httpOnly cookie is always used.
      window.location.assign(redirectTo);
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    if (role === 'admin') {
      setError('Admin login is allowed only with email and password.');
      return;
    }
    const roleMap: Record<string, string> = { citizen: 'CITIZEN', ngo: 'NGO', admin: 'ADMIN' };
    window.location.href = `/api/auth/google?role=${roleMap[role]}`;
  };

  return (
    <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col">
      {/* Top Navigation (Reduced for Login) */}
      <nav className="fixed top-0 w-full z-50 bg-[#f9f6f5]/80 backdrop-blur-xl flex justify-between items-center px-6 py-4 max-w-full">
        <a href="/" className="text-2xl font-black text-[#2f2e2e] tracking-tighter">
          Bharat Kinetic
        </a>
        <div className="flex items-center gap-4">
          <span className="text-on-surface-variant font-body text-sm hidden md:block">New here?</span>
          <a href="/register" className="bg-secondary-container text-on-secondary-container px-5 py-2 rounded-xl font-label font-bold text-sm transition-all duration-200 active:scale-95">
            Join the Movement
          </a>
        </div>
      </nav>

      <main className="flex-grow flex flex-col md:flex-row pt-20">
        {/* Visual/Narrative Side */}
        <section className="relative w-full md:w-1/2 lg:w-3/5 overflow-hidden flex items-center justify-center p-8 md:p-16 min-h-[400px]">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img className="w-full h-full object-cover" alt="Modern clean Indian city boulevard" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZIRQNzcqDd9Y0h7mojm3cZ6aJS2TJZ4QCp0CRAb9pYw3ai9j15UFKxftsTlHC1MbD4VZC79HM1ch9OiAArHPdJxGcZA0hoHWlOdsPZaGvf_MCkBHQsl1wGCHzFzOHLj6iXogI8o4Kxt49Sde8HM83brQ73clf2k8_TdBmFNkj8ZpI5bynOJCX3dy-AcgK9Ed6WPkQne0p33P8AtRbj0IEPYbICbIJ3oRqoW6QQNKsnT12zRPR4StofdkvdDseX89DxXTCZQ0PsSU"/>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/60 to-secondary/40 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          {/* Content Overlay */}
          <div className="relative z-10 max-w-2xl text-on-primary">
            <span className="inline-block px-4 py-1.5 bg-tertiary text-on-tertiary rounded-full font-label text-xs font-bold tracking-widest uppercase mb-6">
              The Kinetic Assemblage
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-extrabold tracking-tight mb-8 leading-[1.1]">
              Reclaiming the City, <br/>
              <span className="text-primary-container">Performing Our Duty.</span>
            </h1>
            <p className="text-lg md:text-xl font-body leading-relaxed mb-12 opacity-90 max-w-xl">
              Join thousands of citizens transforming the urban landscape through collective action. Your civic participation is the energy of our progress.
            </p>
            {/* Kinetic Success Numbers */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-surface-container-lowest/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                <div className="text-2xl font-headline font-bold">1.2M+</div>
                <div className="text-xs font-label uppercase tracking-wider opacity-70">Actions Taken</div>
              </div>
              <div className="bg-surface-container-lowest/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                <div className="text-2xl font-headline font-bold">450</div>
                <div className="text-xs font-label uppercase tracking-wider opacity-70">Wards Renewed</div>
              </div>
              <div className="bg-surface-container-lowest/10 backdrop-blur-md p-4 rounded-xl border border-white/10 hidden lg:block">
                <div className="text-2xl font-headline font-bold">98%</div>
                <div className="text-xs font-label uppercase tracking-wider opacity-70">Issue Resolution</div>
              </div>
            </div>
          </div>
        </section>

        {/* Authentication Side */}
        <section className="w-full md:w-1/2 lg:w-2/5 bg-surface flex flex-col justify-center px-8 md:px-12 py-12 md:py-16">
          <div className="max-w-md w-full mx-auto">
            <div className="mb-10">
              <h2 className="text-3xl font-headline font-bold text-on-surface mb-2">Welcome Back</h2>
              <p className="text-on-surface-variant font-body">Select your role to continue your civic journey.</p>
            </div>

            {/* Role Selector */}
            <div className="flex gap-2 p-1 bg-surface-container-low rounded-xl mb-8">
              <button onClick={() => setRole('citizen')} className={`flex-1 py-2 text-sm font-label font-bold rounded-lg transition-all duration-200 ${role === 'citizen' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high/50'}`}>
                Citizen
              </button>
              <button onClick={() => setRole('ngo')} className={`flex-1 py-2 text-sm font-label font-bold rounded-lg transition-all duration-200 ${role === 'ngo' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high/50'}`}>
                NGO
              </button>
              <button onClick={() => setRole('admin')} className={`flex-1 py-2 text-sm font-label font-bold rounded-lg transition-all duration-200 ${role === 'admin' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high/50'}`}>
                Admin
              </button>
            </div>

            {/* ── Google OAuth Button ── */}
            <button
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 py-3.5 px-4 border border-outline-variant/30 rounded-xl hover:bg-surface-container-low transition-all duration-200 active:scale-[0.98] mb-4 group"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span className="text-sm font-label font-bold text-on-surface">Continue with Google</span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center my-6">
              <div className="flex-grow h-px bg-outline-variant/30"></div>
              <span className="px-4 text-xs font-label font-bold uppercase tracking-widest text-outline-variant bg-surface">Or sign in with email</span>
              <div className="flex-grow h-px bg-outline-variant/30"></div>
            </div>

            {/* Login Form */}
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-label font-bold uppercase tracking-wider text-on-surface-variant mb-2">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">mail</span>
                  <input value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 font-body text-on-surface transition-all" placeholder="you@example.com" type="email" required/>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-label font-bold uppercase tracking-wider text-on-surface-variant">Secure Password</label>
                  <a className="text-xs font-label font-bold text-secondary hover:underline" href="#">Forgot?</a>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">lock</span>
                  <input value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 font-body text-on-surface transition-all" placeholder="••••••••" type="password" required/>
                </div>
              </div>

              {error && (
                <div className="bg-error-container/10 text-error text-sm font-bold p-3 rounded-xl border border-error/20">
                  {error}
                </div>
              )}

              <div className="flex items-center gap-3">
                <input className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/40" id="remember" type="checkbox"/>
                <label className="text-sm font-body text-on-surface-variant" htmlFor="remember">Stay signed in for 30 days</label>
              </div>

              <button disabled={loading} className="w-full py-4 bg-gradient-to-tr from-primary to-primary-container text-on-primary font-headline font-extrabold text-lg rounded-xl shadow-[0px_20px_40px_rgba(171,45,0,0.15)] hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50" type="submit">
                {loading ? 'Authenticating...' : 'Enter Workspace'}
              </button>
            </form>

            {/* Testimonial Mini-Card */}
            <div className="mt-12 p-6 bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <span className="material-symbols-outlined text-4xl">format_quote</span>
              </div>
              <p className="text-sm font-body italic text-on-surface-variant mb-4 relative z-10">
                &quot;Finally, a platform that turns our complaints into collective solutions. I&#39;ve seen my neighborhood transform in weeks.&quot;
              </p>
              <div className="flex items-center gap-3">
                <img className="w-10 h-10 rounded-full object-cover" alt="Priya Sharma" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCl8hIpf491HjbQByBlRFnwjU7XXFy7jdh2PDPKSCVpssgFDwMWtKecX7ODjYRBfIOC94KsYOVkj5A1pAkdyguzjad5RB-0Sesf_cxsbPQKlRhc2xQR-rkDgfjyhxE6MeIvOylobfIlW7uoXVZdwbExvQbWU3HflWcYDUs8-SLJ8mRfJUZXllztqMuPG7N0yeCkzyufNi364mLI4SQTkya94YxLacixYbg1h-K9NYX5oo0BIahigBSJ_MwFuAuqyRj-anj08nNxN4c"/>
                <div>
                  <div className="text-xs font-headline font-bold text-on-surface">Priya Sharma</div>
                  <div className="text-[10px] font-label text-tertiary font-bold uppercase">Gold Contributor</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer - Simplified */}
      <footer className="w-full bg-[#f9f6f5] py-8 px-12 mt-auto border-t border-[#dfdcdc]/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
          © 2026 Bharat Kinetic. Powering the Kinetic Assemblage.
        </span>
        <div className="flex gap-6">
          <a className="font-label text-xs uppercase tracking-widest text-on-surface-variant hover:underline hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <a className="font-label text-xs uppercase tracking-widest text-on-surface-variant hover:underline hover:text-primary transition-colors" href="#">Impact Report</a>
          <a className="font-label text-xs uppercase tracking-widest text-on-surface-variant hover:underline hover:text-primary transition-colors" href="#">Contact</a>
        </div>
      </footer>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="animate-spin border-4 border-primary border-t-transparent rounded-full w-12 h-12" />
      </div>
    }>
      <LoginPageContent />
    </Suspense>
  );
}
