'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function NGODashboard() {
  const router = useRouter();
  const [complaints, setComplaints] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);

  // Resolve Modal State
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null);
  const [afterImage, setAfterImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      const userRes = await fetch('/api/auth/me');
      if (!userRes.ok) { router.push('/login'); return; }
      const userData = await userRes.json();
      if (userData.user.role !== 'NGO') {
        router.push(userData.user.role === 'CITIZEN' ? '/dashboard/citizen' : '/dashboard/admin');
        return;
      }
      setUser(userData.user);

      const compRes = await fetch('/api/complaints');
      if (compRes.ok) {
        const compData = await compRes.json();
        setComplaints(compData.complaints);
      }
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchDashboardData(); }, []);

  const handleAccept = async (id: string) => {
    try {
      const res = await fetch(`/api/complaints/${id}/pick`, { method: 'POST' });
      if (res.ok) {
        fetchDashboardData();
      } else {
        const data = await res.json();
        alert(data.message || 'Failed to accept');
      }
    } catch (err) { console.error(err); }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAfterImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleResolveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!afterImage || !selectedComplaint) { setError('Upload the after-cleanup photo'); return; }

    setLoading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('afterImage', afterImage);

      const res = await fetch(`/api/complaints/${selectedComplaint._id}/resolve`, { method: 'POST', body: formData });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to resolve');
      }
      setSelectedComplaint(null); setAfterImage(null); setPreviewUrl(null);
      fetchDashboardData();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error');
    } finally { setLoading(false); }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      router.push('/login');
      router.refresh();
    }
  };

  if (!user) return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <div className="animate-spin border-4 border-secondary border-t-transparent rounded-full w-12 h-12" />
    </div>
  );

  const pending = complaints.filter(c => c.status === 'PENDING');
  const accepted = complaints.filter(c => c.status === 'ACCEPTED');
  const resolved = complaints.filter(c => c.status === 'RESOLVED');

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
            <span className="text-xl font-extrabold text-secondary tracking-tighter cursor-pointer" onClick={() => router.push('/')}>Bharat Kinetic</span>
            <span className="text-xs text-on-surface-variant opacity-70">NGO Command Center</span>
          </div>
          <nav className="flex-1 flex flex-col gap-2">
            <a className="flex items-center gap-3 px-4 py-3 bg-surface-container-lowest text-secondary rounded-xl shadow-sm" href="#">
              <span className="material-symbols-outlined">assignment</span> Mission Control
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all" href="/impact">
              <span className="material-symbols-outlined">campaign</span> Movements
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all" href="/">
              <span className="material-symbols-outlined">home</span> Home
            </a>
          </nav>

          {/* Status Card */}
          <div className="mt-auto p-5 bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm text-center">
            <div className="text-[10px] text-secondary font-black uppercase tracking-widest mb-1">Status</div>
            <div className="text-lg font-heading font-black mb-1">
              {user.isVerified ? (
                <span className="text-tertiary flex justify-center items-center gap-1.5"><span className="material-symbols-outlined text-sm">verified</span>VERIFIED</span>
              ) : (
                <span className="text-primary">PENDING</span>
              )}
            </div>
            <div className="text-[10px] text-on-surface-variant mt-1">Resolved: {resolved.length} issues</div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 md:ml-64 min-h-screen pb-10">
          {/* Top Bar */}
          <header className="fixed top-0 right-0 left-0 md:left-64 bg-surface/80 backdrop-blur-xl z-50 shadow-[0px_2px_10px_rgba(47,46,46,0.06)] px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-heading font-black text-on-surface tracking-tighter">{user.name}</h1>
            <button onClick={handleLogout} className="bg-secondary text-on-secondary px-5 py-2 rounded-full font-bold text-sm hover:bg-secondary-dim transition-all active:scale-95 shadow-md">
              Sign Out
            </button>
          </header>

          <div className="p-6 md:p-8 mt-20">
            {/* Stats Row */}
            <section className="grid grid-cols-3 gap-4 mb-10">
              <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/10 shadow-sm">
                <div className="text-xs text-on-surface-variant font-bold uppercase tracking-wider mb-1">Pending</div>
                <div className="text-3xl font-heading font-black text-primary">{pending.length}</div>
              </div>
              <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/10 shadow-sm">
                <div className="text-xs text-on-surface-variant font-bold uppercase tracking-wider mb-1">In Progress</div>
                <div className="text-3xl font-heading font-black text-secondary">{accepted.length}</div>
              </div>
              <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/10 shadow-sm">
                <div className="text-xs text-on-surface-variant font-bold uppercase tracking-wider mb-1">Resolved</div>
                <div className="text-3xl font-heading font-black text-tertiary">{resolved.length}</div>
              </div>
            </section>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {/* Pending Reports */}
              <div className="flex flex-col gap-5">
                <h2 className="text-xl font-heading font-black text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">inbox</span> New Local Reports
                  <span className="text-xs font-body text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded-full ml-auto">{pending.length}</span>
                </h2>

                {pending.length === 0 ? (
                  <div className="bg-surface-container-lowest p-10 rounded-2xl border border-dashed border-outline-variant/20 text-center">
                    <span className="material-symbols-outlined text-3xl text-on-surface-variant/30 mb-2 block">check_circle</span>
                    <p className="text-sm text-on-surface-variant">No pending complaints. All clear!</p>
                  </div>
                ) : (
                  pending.map(comp => (
                    <div key={comp._id} className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden flex flex-col sm:flex-row group">
                      <div className="w-full sm:w-32 h-40 sm:h-auto shrink-0 overflow-hidden relative">
                        <img src={comp.images?.before} alt="Issue" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        <span className="absolute bottom-2 right-2 bg-primary text-white text-[9px] px-2 py-0.5 rounded font-bold">NEW</span>
                      </div>
                      <div className="flex-1 p-5 flex flex-col">
                        <h3 className="font-heading font-bold text-base text-on-surface mb-1">{comp.title || comp.category}</h3>
                        <p className="text-xs text-on-surface-variant mb-1 flex items-start gap-1">
                          <span className="material-symbols-outlined text-xs text-primary">location_on</span>
                          {comp.location?.address || 'No address'}
                        </p>
                        <p className="text-[10px] text-on-surface-variant/70 mb-3">by {comp.citizenId?.name || 'Citizen'}</p>
                        <button onClick={() => handleAccept(comp._id)} className="mt-auto w-full py-2.5 bg-secondary text-on-secondary rounded-xl font-bold text-xs hover:bg-secondary-dim active:scale-95 transition-all shadow-sm">
                          Accept & Assign to Team
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Active Missions */}
              <div className="flex flex-col gap-5">
                <h2 className="text-xl font-heading font-black text-secondary flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">engineering</span> Your Active Missions
                  <span className="text-xs font-body text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded-full ml-auto">{accepted.length}</span>
                </h2>

                {accepted.length === 0 ? (
                  <div className="bg-surface-container-lowest p-10 rounded-2xl border border-dashed border-secondary/20 text-center">
                    <span className="material-symbols-outlined text-3xl text-on-surface-variant/30 mb-2 block">construction</span>
                    <p className="text-sm text-on-surface-variant">Accept a complaint to start a mission.</p>
                  </div>
                ) : (
                  accepted.map(comp => (
                    <div key={comp._id} className="bg-surface-container-lowest rounded-2xl border border-secondary/20 shadow-sm overflow-hidden flex flex-col sm:flex-row relative">
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary"></div>
                      <div className="w-full sm:w-32 h-40 sm:h-auto shrink-0 overflow-hidden relative">
                        <img src={comp.images?.before} alt="Issue" className="w-full h-full object-cover" />
                        <span className="absolute bottom-2 right-2 bg-secondary text-white text-[9px] px-2 py-0.5 rounded font-bold backdrop-blur-sm">IN PROGRESS</span>
                      </div>
                      <div className="flex-1 p-5 pl-6 flex flex-col">
                        <h3 className="font-heading font-bold text-base text-on-surface mb-1">{comp.title || comp.category}</h3>
                        <p className="text-xs text-on-surface-variant mb-3 flex items-start gap-1">
                          <span className="material-symbols-outlined text-xs text-secondary">location_on</span>
                          {comp.location?.address || 'No address'}
                        </p>
                        <button onClick={() => setSelectedComplaint(comp)} className="mt-auto w-full py-2.5 bg-tertiary text-on-tertiary rounded-xl font-bold text-xs hover:bg-tertiary-dim active:scale-95 transition-all shadow-sm flex items-center justify-center gap-1.5">
                          <span className="material-symbols-outlined text-sm">check_circle</span> Mark as Resolved
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Resolution Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4" onClick={() => { setSelectedComplaint(null); setPreviewUrl(null); setAfterImage(null); }}>
          <div className="w-full max-w-lg bg-surface-container-lowest rounded-3xl border border-tertiary/20 shadow-2xl p-8 relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => { setSelectedComplaint(null); setPreviewUrl(null); setAfterImage(null); }} className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface">
              <span className="material-symbols-outlined">close</span>
            </button>

            <h2 className="text-2xl font-heading font-black text-on-surface mb-1">Resolve Issue</h2>
            <p className="text-on-surface-variant text-sm mb-6">{selectedComplaint.title || selectedComplaint.category}</p>

            {error && <div className="mb-4 p-3 rounded-xl bg-error-container/10 text-error text-sm font-bold border border-error/20">{error}</div>}

            <form onSubmit={handleResolveSubmit} className="flex flex-col gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Upload &apos;After&apos; Photo</label>
                <div className="relative border-2 border-dashed border-tertiary/30 bg-tertiary/5 rounded-2xl p-6 text-center hover:border-tertiary/60 cursor-pointer overflow-hidden min-h-[160px] flex items-center justify-center transition-colors">
                  <input type="file" accept="image/*" onChange={handleImageChange} required className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
                  {previewUrl ? (
                    <div className="absolute inset-0 z-10">
                      <img src={previewUrl} alt="Preview" className="w-full h-full object-cover opacity-90" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <p className="text-white font-bold bg-black/60 px-4 py-2 rounded-lg text-sm">Change Image</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2 z-10">
                      <span className="material-symbols-outlined text-3xl text-tertiary">photo_camera</span>
                      <p className="text-on-surface-variant text-sm font-medium">Capture the restored area</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => { setSelectedComplaint(null); setPreviewUrl(null); setAfterImage(null); }} className="flex-1 py-3 border border-outline-variant/30 rounded-xl font-bold text-sm text-on-surface-variant hover:bg-surface-container-high transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="flex-1 py-3 bg-tertiary text-on-tertiary rounded-xl font-bold text-sm hover:bg-tertiary-dim transition-all active:scale-95 disabled:opacity-50 shadow-md">
                  {loading ? 'Uploading...' : 'Complete Mission'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
