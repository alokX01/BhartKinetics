'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [ngos, setNgos] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Auth check
      const meRes = await fetch('/api/auth/me');
      if (!meRes.ok) { router.push('/login'); return; }
      const meData = await meRes.json();
      if (meData.user.role !== 'ADMIN') {
        router.push(meData.user.role === 'NGO' ? '/dashboard/ngo' : '/dashboard/citizen');
        return;
      }
      setUser(meData.user);

      // Fetch all data in parallel
      const [ngoRes, userRes, compRes] = await Promise.all([
        fetch('/api/admin/ngos'),
        fetch('/api/admin/users'),
        fetch('/api/complaints'),
      ]);

      if (ngoRes.ok) {
        const ngoData = await ngoRes.json();
        setNgos(ngoData.ngos || []);
      }
      if (userRes.ok) {
        const userData = await userRes.json();
        setUsers(userData.users || []);
      }
      if (compRes.ok) {
        const compData = await compRes.json();
        setComplaints(compData.complaints || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyNGO = async (id: string, isVerified: boolean) => {
    try {
      const res = await fetch(`/api/admin/ngos/${id}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isVerified }),
      });
      if (res.ok) fetchData();
    } catch (err) { console.error(err); }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      router.push('/login');
      router.refresh();
    }
  };

  if (!user || loading) return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <div className="animate-spin border-4 border-primary border-t-transparent rounded-full w-12 h-12" />
    </div>
  );

  const totalUsers = users.filter(u => u.role === 'CITIZEN').length;
  const totalNGOs = ngos.length;
  const resolvedComplaints = complaints.filter(c => c.status === 'RESOLVED');
  const pendingComplaints = complaints.filter(c => c.status === 'PENDING');
  const acceptedComplaints = complaints.filter(c => c.status === 'ACCEPTED');

  return (
    <div className="bg-surface text-on-surface min-h-screen" style={{fontFamily: "'Manrope', sans-serif"}}>
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        h1, h2, h3, .font-heading { font-family: 'Plus Jakarta Sans', sans-serif !important; }
      `}} />

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col p-4 gap-2 h-screen w-64 bg-surface-container-low fixed left-0 top-0 z-40 text-sm font-semibold border-r border-outline-variant/10">
          <div className="flex flex-col gap-1 mb-8">
            <span className="text-xl font-extrabold text-primary tracking-tighter cursor-pointer" onClick={() => router.push('/')}>Bharat Kinetic</span>
            <span className="text-xs text-on-surface-variant opacity-70">Super-Admin</span>
          </div>
          <nav className="flex-1 flex flex-col gap-2">
            <a className="flex items-center gap-3 px-4 py-3 bg-surface-container-lowest text-primary rounded-xl shadow-sm" href="#">
              <span className="material-symbols-outlined">dashboard</span> Dashboard
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all" href="#">
              <span className="material-symbols-outlined">analytics</span> Reports
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all" href="#">
              <span className="material-symbols-outlined">groups</span> Movements
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all" href="#">
              <span className="material-symbols-outlined">assignment</span> Issues
            </a>
          </nav>
          <div className="mt-auto pt-4 border-t border-outline-variant/10">
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all" href="/">
              <span className="material-symbols-outlined">home</span> Home
            </a>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 md:ml-64 min-h-screen pb-10">
          {/* Top Bar */}
          <header className="fixed top-0 right-0 left-0 md:left-64 bg-surface/80 backdrop-blur-xl z-50 shadow-[0px_2px_10px_rgba(47,46,46,0.06)] px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-heading font-black text-on-surface tracking-tighter hidden md:block">Super-Admin</h1>
            <div className="flex items-center gap-3">
              <span className="text-xs text-on-surface-variant hidden md:block font-bold">{user.email}</span>
              <button onClick={handleLogout} className="bg-primary text-on-primary px-6 py-2 rounded-full font-bold text-sm hover:bg-primary-dim transition-all active:scale-95 shadow-md">Sign Out</button>
            </div>
          </header>

          <div className="p-6 md:p-8 mt-20">
            {/* Metrics */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:-translate-y-1 transition-transform">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-on-surface-variant font-semibold text-sm">Citizens</span>
                  <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">person</span>
                </div>
                <div className="text-3xl font-heading font-black text-on-surface">{totalUsers}</div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:-translate-y-1 transition-transform">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-on-surface-variant font-semibold text-sm">NGO Partners</span>
                  <span className="material-symbols-outlined text-secondary bg-secondary/10 p-2 rounded-lg">volunteer_activism</span>
                </div>
                <div className="text-3xl font-heading font-black text-on-surface">{totalNGOs}</div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:-translate-y-1 transition-transform">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-on-surface-variant font-semibold text-sm">Issues Resolved</span>
                  <span className="material-symbols-outlined text-tertiary bg-tertiary/10 p-2 rounded-lg">verified</span>
                </div>
                <div className="text-3xl font-heading font-black text-on-surface">{resolvedComplaints.length}</div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:-translate-y-1 transition-transform">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-on-surface-variant font-semibold text-sm">Total Issues</span>
                  <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">report</span>
                </div>
                <div className="text-3xl font-heading font-black text-on-surface">{complaints.length}</div>
              </div>
            </section>

            {/* Pending Issues Queue */}
            <section className="mb-10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-heading font-black text-on-surface tracking-tight">Issue Queue</h2>
                  <p className="text-on-surface-variant text-sm">{pendingComplaints.length} pending, {acceptedComplaints.length} in progress</p>
                </div>
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {complaints.slice(0, 6).map(comp => (
                  <div key={comp._id} className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden flex flex-col sm:flex-row">
                    <div className="w-full sm:w-36 h-36 sm:h-auto shrink-0 overflow-hidden relative">
                      {comp.images?.before ? (
                        <img src={comp.images.before} alt="Issue" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                          <span className="material-symbols-outlined text-3xl text-on-surface-variant/30">image</span>
                        </div>
                      )}
                      {comp.images?.after && (
                        <div className="absolute top-2 right-2 bg-tertiary text-white text-[9px] px-2 py-0.5 rounded font-bold">RESOLVED</div>
                      )}
                    </div>
                    <div className="flex-1 p-4">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-heading font-bold text-sm text-on-surface">{comp.title || comp.category}</h4>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase shrink-0 ${comp.status === 'RESOLVED' ? 'bg-tertiary/10 text-tertiary' : comp.status === 'ACCEPTED' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                          {comp.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-on-surface-variant flex items-center gap-1 mb-1">
                        <span className="material-symbols-outlined text-[10px]">location_on</span>
                        {comp.location?.address || 'Unknown'}
                      </p>
                      <p className="text-[10px] text-on-surface-variant/70">by {comp.citizenId?.name || 'Citizen'} · {new Date(comp.createdAt).toLocaleDateString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>
              {complaints.length === 0 && (
                <div className="bg-surface-container-lowest p-10 rounded-2xl border border-dashed border-outline-variant/20 text-center">
                  <p className="text-on-surface-variant text-sm">No complaints yet. The platform is clean!</p>
                </div>
              )}
            </section>

            {/* NGO Registry */}
            <section className="mb-10">
              <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant/10 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-heading font-black text-on-surface">NGO Registry</h3>
                    <p className="text-xs text-on-surface-variant mt-0.5">{ngos.length} organizations registered</p>
                  </div>
                </div>
                {ngos.length === 0 ? (
                  <div className="p-10 text-center text-on-surface-variant text-sm">No NGOs registered yet.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-surface-container-low text-on-surface-variant text-[10px] font-black uppercase tracking-widest border-b border-outline-variant/10">
                        <tr>
                          <th className="px-6 py-3">Name</th>
                          <th className="px-6 py-3">Email</th>
                          <th className="px-6 py-3">Status</th>
                          <th className="px-6 py-3">Joined</th>
                          <th className="px-6 py-3">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/10">
                        {ngos.map(ngo => (
                          <tr key={ngo._id} className="hover:bg-surface transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center font-heading font-black text-secondary text-xs">
                                  {ngo.name?.substring(0, 2).toUpperCase()}
                                </div>
                                <span className="font-bold text-sm text-on-surface">{ngo.name}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-xs text-on-surface-variant">{ngo.email}</td>
                            <td className="px-6 py-4">
                              {ngo.isVerified ? (
                                <span className="text-tertiary text-xs font-bold bg-tertiary/10 px-2 py-0.5 rounded flex items-center gap-1 w-fit">
                                  <span className="w-1.5 h-1.5 bg-tertiary rounded-full"></span> Verified
                                </span>
                              ) : (
                                <span className="text-on-surface-variant text-xs font-bold bg-surface-container-high px-2 py-0.5 rounded flex items-center gap-1 w-fit">
                                  <span className="w-1.5 h-1.5 bg-on-surface-variant rounded-full"></span> Pending
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-xs text-on-surface-variant">{new Date(ngo.createdAt).toLocaleDateString('en-IN')}</td>
                            <td className="px-6 py-4">
                              {ngo.isVerified ? (
                                <button onClick={() => handleVerifyNGO(ngo._id, false)} className="text-[10px] font-bold text-on-surface-variant hover:text-error uppercase tracking-widest bg-surface-container-low px-3 py-1.5 rounded-lg transition-colors">Revoke</button>
                              ) : (
                                <button onClick={() => handleVerifyNGO(ngo._id, true)} className="text-[10px] font-bold text-on-primary bg-primary hover:bg-primary-dim uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-sm transition-colors">Approve</button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>

            {/* User Registry */}
            <section className="mb-10">
              <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant/10 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-outline-variant/10">
                  <h3 className="text-xl font-heading font-black text-on-surface">User Registry</h3>
                  <p className="text-xs text-on-surface-variant mt-0.5">{users.length} total users</p>
                </div>
                {users.length === 0 ? (
                  <div className="p-10 text-center text-on-surface-variant text-sm">No users yet.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-surface-container-low text-on-surface-variant text-[10px] font-black uppercase tracking-widest border-b border-outline-variant/10">
                        <tr>
                          <th className="px-6 py-3">Name</th>
                          <th className="px-6 py-3">Email</th>
                          <th className="px-6 py-3">Role</th>
                          <th className="px-6 py-3">Points</th>
                          <th className="px-6 py-3">Joined</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/10">
                        {users.slice(0, 20).map(u => (
                          <tr key={u._id} className="hover:bg-surface transition-colors">
                            <td className="px-6 py-4 font-bold text-sm text-on-surface">{u.name}</td>
                            <td className="px-6 py-4 text-xs text-on-surface-variant">{u.email}</td>
                            <td className="px-6 py-4">
                              <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${u.role === 'ADMIN' ? 'bg-primary/10 text-primary' : u.role === 'NGO' ? 'bg-secondary/10 text-secondary' : 'bg-surface-container-high text-on-surface-variant'}`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="px-6 py-4 font-bold text-sm text-on-surface">{u.points || 0}</td>
                            <td className="px-6 py-4 text-xs text-on-surface-variant">{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Footer */}
          <footer className="bg-surface-container-lowest border-t border-outline-variant/10 px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="font-heading font-black text-sm text-on-surface">Bharat Kinetic</span>
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">© 2026 Bharat Kinetic. Admin Panel.</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
