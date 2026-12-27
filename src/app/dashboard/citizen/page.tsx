'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CitizenDashboard() {
  const router = useRouter();
  const [complaints, setComplaints] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('GARBAGE');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [beforeImage, setBeforeImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchDashboardData = async () => {
    try {
      const userRes = await fetch('/api/auth/me');
      if (!userRes.ok) { router.push('/login'); return; }
      const userData = await userRes.json();
      if (userData.user.role !== 'CITIZEN') {
        router.push(userData.user.role === 'NGO' ? '/dashboard/ngo' : '/dashboard/admin');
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

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBeforeImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!beforeImage) { setError('Please upload a photo of the issue'); return; }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const formData = new FormData();
      formData.append('title', title || category);
      formData.append('category', category);
      formData.append('description', description);
      formData.append('address', address);
      formData.append('lat', '28.7041');
      formData.append('lng', '77.1025');
      formData.append('beforeImage', beforeImage);

      const res = await fetch('/api/complaints', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to submit complaint');

      setTitle(''); setCategory('GARBAGE'); setDescription('');
      setAddress(''); setBeforeImage(null); setPreviewUrl(null);
      setSuccess('Issue reported successfully! +10 Civic Points 🎉');
      fetchDashboardData();
      setTimeout(() => setSuccess(''), 5000);

    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setLoading(false);
    }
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
      <div className="animate-spin border-4 border-primary border-t-transparent rounded-full w-12 h-12" />
    </div>
  );

  const statusColor = (s: string) => s === 'RESOLVED' ? 'bg-tertiary/10 text-tertiary border-tertiary/20' : s === 'ACCEPTED' ? 'bg-secondary/10 text-secondary border-secondary/20' : 'bg-primary/10 text-primary border-primary/20';
  const statusBar = (s: string) => s === 'RESOLVED' ? 'bg-tertiary' : s === 'ACCEPTED' ? 'bg-secondary' : 'bg-primary';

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
            <span className="text-xs text-on-surface-variant opacity-70">Citizen Dashboard</span>
          </div>
          <nav className="flex-1 flex flex-col gap-2">
            <a className="flex items-center gap-3 px-4 py-3 bg-surface-container-lowest text-primary rounded-xl shadow-sm" href="#">
              <span className="material-symbols-outlined">dashboard</span> Dashboard
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all" href="/impact">
              <span className="material-symbols-outlined">leaderboard</span> Live Impact
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all" href="/">
              <span className="material-symbols-outlined">home</span> Home
            </a>
          </nav>

          {/* Civic Score Card */}
          <div className="mt-auto p-5 bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm text-center">
            <div className="text-[10px] text-secondary font-black uppercase tracking-widest mb-1">Civic Score</div>
            <div className="text-4xl font-heading font-black text-on-surface mb-1">{user.points || 0}</div>
            <div className="text-xs text-on-surface-variant">Active Contributor</div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 md:ml-64 min-h-screen pb-10">
          {/* Top Bar */}
          <header className="fixed top-0 right-0 left-0 md:left-64 bg-surface/80 backdrop-blur-xl z-50 shadow-[0px_2px_10px_rgba(47,46,46,0.06)] px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-heading font-black text-on-surface tracking-tighter">Welcome, {user.name}</h1>
            <div className="flex items-center gap-3">
              <span className="text-xs text-on-surface-variant hidden md:block font-bold">{user.email}</span>
              <button onClick={handleLogout} className="bg-primary text-on-primary px-5 py-2 rounded-full font-bold text-sm hover:bg-primary-dim transition-all active:scale-95 shadow-md">
                Sign Out
              </button>
            </div>
          </header>

          <div className="p-6 md:p-8 mt-20">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

              {/* Report Issue Form */}
              <div className="xl:col-span-5 flex flex-col gap-6">
                <div>
                  <h2 className="text-2xl font-heading font-black text-on-surface tracking-tight">Report Issue</h2>
                  <p className="text-on-surface-variant text-sm mt-1">Snap it. Report it. Watch it get fixed.</p>
                </div>

                <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/10 shadow-sm">

                  {error && <div className="mb-4 p-3 rounded-xl bg-error-container/10 text-error text-sm font-bold border border-error/20">{error}</div>}
                  {success && <div className="mb-4 p-3 rounded-xl bg-tertiary-container/20 text-tertiary text-sm font-bold border border-tertiary/20 flex items-center gap-2"><span className="material-symbols-outlined text-sm">check_circle</span>{success}</div>}

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {/* Title */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Title</label>
                      <input value={title} onChange={e => setTitle(e.target.value)} className="w-full px-4 py-3.5 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 text-on-surface transition-all text-sm" placeholder="e.g. Broken Streetlight" required />
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Category</label>
                      <select value={category} onChange={e => setCategory(e.target.value)} className="w-full px-4 py-3.5 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 text-on-surface text-sm">
                        <option value="GARBAGE">🗑️ Garbage / Waste Dump</option>
                        <option value="POTHOLE">🕳️ Pothole / Broken Road</option>
                        <option value="WATER_LOGGING">💧 Water Logging</option>
                        <option value="STREETLIGHT">💡 Broken Streetlight</option>
                        <option value="POLLUTION">🏭 Air/Water Pollution</option>
                        <option value="OTHER">📋 Other Issue</option>
                      </select>
                    </div>

                    {/* Address */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Location Address</label>
                      <input value={address} onChange={e => setAddress(e.target.value)} className="w-full px-4 py-3.5 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 text-on-surface transition-all text-sm" placeholder="MG Road, Near Metro Station" required />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Description</label>
                      <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full px-4 py-3.5 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/40 text-on-surface resize-none text-sm" placeholder="Describe the issue..." required />
                    </div>

                    {/* Photo Upload */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Visual Evidence</label>
                      <div className="relative border-2 border-dashed border-outline-variant/30 rounded-2xl p-6 text-center hover:border-primary/50 cursor-pointer bg-surface-container-low/30 overflow-hidden transition-colors min-h-[140px] flex items-center justify-center">
                        <input type="file" accept="image/*" onChange={handleImageChange} required className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
                        {previewUrl ? (
                          <div className="absolute inset-0 z-10">
                            <img src={previewUrl} alt="Preview" className="w-full h-full object-cover opacity-80" />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <p className="text-white font-bold bg-black/60 px-4 py-2 rounded-lg text-sm">Change Image</p>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-2 z-10">
                            <span className="material-symbols-outlined text-3xl text-on-surface-variant">photo_camera</span>
                            <p className="text-on-surface-variant text-sm font-medium">Click to upload photo</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <button disabled={loading} type="submit" className="w-full py-4 bg-gradient-to-tr from-primary to-primary-container text-on-primary font-heading font-extrabold text-base rounded-xl shadow-[0px_15px_30px_rgba(171,45,0,0.15)] hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2 mt-2">
                      <span className="material-symbols-outlined text-xl">{loading ? 'hourglass_empty' : 'send'}</span>
                      {loading ? 'Uploading...' : 'Transmit Report'}
                    </button>
                  </form>
                </div>
              </div>

              {/* Live Feed */}
              <div className="xl:col-span-7 flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-heading font-black text-on-surface tracking-tight">Your Reports</h2>
                    <p className="text-on-surface-variant text-sm mt-1">Track your reported issues in real time.</p>
                  </div>
                  <span className="bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full text-xs font-bold">{complaints.length} Total</span>
                </div>

                {complaints.length === 0 ? (
                  <div className="bg-surface-container-lowest p-12 rounded-3xl border border-outline-variant/10 shadow-sm text-center border-dashed">
                    <span className="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-3 block">eco</span>
                    <h3 className="text-lg font-heading font-bold text-on-surface-variant mb-1">No active reports</h3>
                    <p className="text-sm text-on-surface-variant/70">Submit a report to begin tracking civic issues.</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-5">
                    {complaints.map((comp) => (
                      <div key={comp._id} className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden flex flex-col sm:flex-row relative group hover:-translate-y-0.5 transition-transform">
                        {/* Status Bar */}
                        <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${statusBar(comp.status)}`}></div>

                        {/* Image */}
                        <div className="w-full sm:w-40 h-48 sm:h-auto shrink-0 relative overflow-hidden">
                          <img src={comp.images?.before || '/placeholder.jpg'} alt="Issue" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          {comp.images?.after && (
                            <div className="absolute inset-0 w-1/2 overflow-hidden border-r-2 border-white">
                              <img src={comp.images.after} className="h-full object-cover min-w-[10rem]" alt="After" />
                              <span className="absolute bottom-1 left-1 bg-tertiary text-white text-[9px] px-2 py-0.5 rounded font-bold">AFTER</span>
                            </div>
                          )}
                          {!comp.images?.after && (
                            <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[9px] px-2 py-0.5 rounded font-bold">BEFORE</span>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 p-5 flex flex-col pl-6">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <h3 className="font-heading font-bold text-lg text-on-surface leading-tight">{comp.title || comp.category}</h3>
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border shrink-0 ${statusColor(comp.status)}`}>
                              {comp.status}
                            </span>
                          </div>

                          <p className="text-xs text-on-surface-variant mb-3 flex items-start gap-1.5">
                            <span className="material-symbols-outlined text-sm text-primary mt-0.5">location_on</span>
                            {comp.location?.address || comp.address || 'Unknown location'}
                          </p>

                          <p className="text-xs text-on-surface-variant/80 line-clamp-2 mb-4">{comp.description}</p>

                          <div className="mt-auto flex items-center justify-between border-t border-outline-variant/10 pt-3 text-xs text-on-surface-variant">
                            <span>👍 {comp.appreciationCount || 0} Backers</span>
                            <span>{new Date(comp.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
