import Link from 'next/link';

export default function LandingPage() {
  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 glass-header h-20 border-none">
        <div className="max-w-7xl mx-auto px-8 h-full flex justify-between items-center">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-black text-on-surface tracking-[-0.02em] font-headline">Bharat Kinetic</span>
            <div className="hidden md:flex items-center gap-6">
              <Link className="text-primary border-b-2 border-primary pb-1 font-headline font-bold tracking-tight text-sm" href="#">Issues Feed</Link>
              <Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-headline font-bold tracking-tight text-sm" href="#">Impact Leaderboard</Link>
              <Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-headline font-bold tracking-tight text-sm" href="#">NGO Partners</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden md:flex kinetic-gradient text-on-primary px-6 py-2.5 rounded-xl font-bold text-sm transition-transform active:scale-95">Report Now</Link>
            <button className="md:hidden text-on-surface">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center overflow-hidden px-8">
          <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
            <div className="z-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-widest mb-6">The Civic Movement</span>
              <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-on-surface tracking-tighter leading-[1.1] mb-8">
                Reclaim Your City. Start the <span className="text-primary italic">Kinetic</span> Movement.
              </h1>
              <p className="text-xl text-on-surface-variant leading-relaxed mb-10 max-w-lg">
                Empowering citizens to transform urban chaos into organized progress. Real-time tracking, collective action, and systemic change.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/register" className="kinetic-gradient text-on-primary px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 transition-transform hover:scale-105 active:scale-95">Report an Issue</Link>
                <Link href="/register" className="bg-surface-container-lowest border border-outline-variant/15 text-on-surface px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-low transition-colors">Join the Movement</Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
                <img className="w-full h-[600px] object-cover" alt="Modern panoramic view of a clean vibrant Indian city skyline during sunset" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNG7gTQahXasB2PpQStdCdm2F4MSDY6YL2ciF-CzxaiIVdKMotbaZyh81hDJwM6ZLs2xEySejVirETHxG4pk-D2Nx3qs0qQ5wMdXvWPmrR-Pa5vxnqSMnyYSaZ9aHNLlpm6A93Nrmw2slawePqkP_wGjjrcochdrcG791UF9Hf3Yf_wQ4dTtz0u7iW5H43iUIXEQyzUUGcrZpO6jOJBRkl1H6QNEtJS0lxlltNfrmE9auqSMBY11DTkO_3sgeehjDDVRULXFm4fTQ" />
              </div>
              {/* Overlapping Impact Card */}
              <div className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-6 rounded-2xl shadow-xl max-w-[240px]">
                <div className="flex items-center gap-3 mb-2">
                  <span className="p-2 bg-tertiary-container text-on-tertiary-container rounded-lg material-symbols-outlined">verified</span>
                  <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">Live Progress</span>
                </div>
                <div className="text-2xl font-black text-on-surface">12,840+</div>
                <div className="text-sm text-on-surface-variant">Potholes Fixed this week</div>
              </div>
            </div>
          </div>
        </section>

        {/* Real-time Ticker / Impact Section */}
        <section className="bg-surface-container-low py-16 border-y border-outline-variant/10">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-wrap justify-between items-center gap-12">
              <div className="flex flex-col">
                <span className="text-primary font-black text-4xl mb-1">12,840+</span>
                <span className="text-on-surface-variant font-medium uppercase tracking-widest text-xs">Potholes Fixed</span>
              </div>
              <div className="w-px h-12 bg-outline-variant/20 hidden md:block"></div>
              <div className="flex flex-col">
                <span className="text-primary font-black text-4xl mb-1">5,200+</span>
                <span className="text-on-surface-variant font-medium uppercase tracking-widest text-xs">Tons of Garbage Cleared</span>
              </div>
              <div className="w-px h-12 bg-outline-variant/20 hidden md:block"></div>
              <div className="flex flex-col">
                <span className="text-primary font-black text-4xl mb-1">89%</span>
                <span className="text-on-surface-variant font-medium uppercase tracking-widest text-xs">Success Rate</span>
              </div>
              <div className="w-px h-12 bg-outline-variant/20 hidden md:block"></div>
              <div className="flex flex-col">
                <span className="text-primary font-black text-4xl mb-1">245+</span>
                <span className="text-on-surface-variant font-medium uppercase tracking-widest text-xs">Cities Active</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-24 px-8 bg-surface">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <h2 className="text-4xl font-headline font-extrabold text-on-surface mb-4">Precision Civic Tools.</h2>
              <p className="text-on-surface-variant max-w-xl">Harnessing technology to address every aspect of your urban living experience.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Feature Card 1 */}
              <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm border border-outline-variant/5 group hover:bg-surface-container transition-colors">
                <div className="w-14 h-14 bg-secondary-container text-secondary rounded-2xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl">air_purifier</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Pollution Tracker</h3>
                <p className="text-on-surface-variant leading-relaxed">Hyper-local air quality sensors providing real-time data to mobilize local advocacy groups.</p>
              </div>
              {/* Feature Card 2 */}
              <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm border border-outline-variant/5 group hover:bg-surface-container transition-colors">
                <div className="w-14 h-14 bg-tertiary-container text-on-tertiary-container rounded-2xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl">delete_sweep</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Garbage Disposal</h3>
                <p className="text-sm text-on-surface-variant">Report illegal dumping and track city waste management performance.</p>
              </div>
              {/* Feature Card 3 */}
              <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm border border-outline-variant/5 group hover:bg-surface-container transition-colors">
                <div className="w-14 h-14 bg-primary-container text-on-primary-container rounded-2xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl">construction</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Infrastructure</h3>
                <p className="text-sm text-on-surface-variant">Alert officials about broken pipes, streetlights, or dangerous potholes.</p>
              </div>
              {/* Feature Card 4 */}
              <div className="md:col-span-1 bg-surface-container-highest p-8 rounded-[2rem] shadow-sm group hover:scale-[1.02] transition-transform">
                <div className="w-14 h-14 bg-on-surface text-surface rounded-2xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl">shield_person</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Safety</h3>
                <p className="text-sm text-on-surface-variant">Community-led safety patrols and emergency response tagging.</p>
              </div>
              {/* Feature Card 5 (Large CTA Card) */}
              <div className="md:col-span-3 kinetic-gradient p-10 rounded-[2rem] flex flex-col md:flex-row items-center gap-10">
                <div className="flex-1">
                  <h3 className="text-3xl font-black text-on-primary mb-4 leading-tight">Ready to see your impact in real-time?</h3>
                  <p className="text-on-primary/80 mb-8">Our dashboard provides a direct line to city administration with verified public pressure.</p>
                  <Link href="/login" className="bg-surface text-primary px-8 py-3 rounded-xl font-bold">Open Citizen Dashboard</Link>
                </div>
                <div className="flex -space-x-4">
                  <img className="w-16 h-16 rounded-full border-4 border-primary object-cover" alt="Community member" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvfs0LRh5NdkyBNhhXvkocOBqQ_KwxJXBlsX7u3pDRawCMfbmjR_OYV-yN39elRFJZZ3U81WdQk31Qb8Dh8xmgEN_YTLERDWjhUxqopkdRgdFnkY8eNSY89gL6wLe-V45NNYk8b8Bxj_nb_wXdqAaB1AEBvNv92CNJ0vML4oTMytoith1aeuCHIxffJ2jx5MdIBkxeQL2gflQgvBlOZGjC-1WsJYasCwMRiUCPJicC4AYQWhHYyZlqjmb6LHREI4DB9Prq5sun8zM"/>
                  <img className="w-16 h-16 rounded-full border-4 border-primary object-cover" alt="Community member" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO_I2an_R_R2ljdBx9RWlvuriLxfDvr8ocXyWtMGgypzGOijV8YajUWDt5LKs-N8hBtXOwPH0GLt0dHwPSpUZoiCk0DNw7z3iOod8WOLWGa0nOOI1wm7yQbMnvldnRzx5AgI02zSa4-Cuo7OpZKNE-58RXdFbQTlT0h8Q-jMUR-o5XrPLqYETK9_UZuJrdv81FqPLIwJ9hnFSoUdUtzUPy4cgCSoSQbfRQ_VHDxMYy1oSpvC27XMD9uzzB5BlohRfaLnNEw66RJXE"/>
                  <img className="w-16 h-16 rounded-full border-4 border-primary object-cover" alt="Community member" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoPsvQMZNAyMA6MBVABhLsDZV-mTEPEDnigXGSdkanW4lQjPhMCndHdZvPtPk2IlnMN1yyPxlICCyTu5ORYi73uEzQquVEbVGubkT9HH9BIDPQjBU6Y0gTZzyMXxz7OK1oAJEaJlboPLgSLX-Utp3Z1EFHFz95gzQcftGi08DYcc2IdY3ViSKBBt_YCgaKcKLL_P-s5p6-53RGrmMvQ6GnkM98P6D_oiT7QGUGO3icSQrUVbn0aoT4FS_v7BtGu6BkoeQP29bVMCw"/>
                  <div className="w-16 h-16 rounded-full border-4 border-primary bg-on-primary-container text-on-primary flex items-center justify-center font-bold text-sm">+2k</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Community Stories Section */}
        <section className="py-24 px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl">
                <span className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block">Success Stories</span>
                <h2 className="text-4xl md:text-5xl font-headline font-extrabold text-on-surface leading-tight">From Complaint to Community Victory.</h2>
              </div>
              <button className="text-primary font-bold flex items-center gap-2 group">
                Explore all stories
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Story Card 1 */}
              <div className="bg-surface-container-lowest rounded-[2rem] overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="relative h-64 overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Community volunteers cleaning a local park" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALF5mCR82mSfZZqEpTt06ZdB8sjwFT1Tqx0bfmlDJ3NgfPSr_2NBh-OUV_fOjz5D4as60fz_PN597WeAZTpqMFcj6DLrabOS85SH49zHw8ol-zNIWdHx7fYI5dAysSx3wa4FwT1JKJEIgffFcgAtcTYTRZYXDPiO7tQ8MMoKh8ETpI9PSAx8sle4vNX4L_K-Gi76KfGNJRSKQOHVmCw6k0uFvlq0O_NBzGSt7P-6MLU52-MupN94lb-tQEfMljUrFn2PCgMiCNKnE"/>
                  <div className="absolute top-4 left-4 bg-tertiary text-on-tertiary px-3 py-1 rounded-full text-xs font-bold">Bangalore</div>
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold mb-3">The Cubbon Park Cleanup</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6">How 200 neighbors used Bharat Kinetic to coordinate a massive restoration project in under 48 hours.</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface">person</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold">Rohan Mehta</div>
                      <div className="text-xs text-on-surface-variant">Lead Coordinator</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Story Card 2 */}
              <div className="bg-surface-container-lowest rounded-[2rem] overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="relative h-64 overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Well-lit Indian street at night" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDnNUi9RCMf1mt0ZH6qLeJvuVbWxaFw2Egm8xam2nzr85ZwP6ZBqCFGbwGRNKRyxBmcu0EnZy6fUBRh9MR3V0hyfKIR8diUFN-qSnW9gC8F7___fOeoOwfYFbo7afQVTS2n4H2tUgojOlisI_O5cqk8lopl4JkbCmZmHjHhRayGLG1q1LT5mRLNNreXYTqdIiK8oVRg1umro6hbePzslq5ynuDrcG40-LgPN3h2EBOS46n3nlAYDAJt_vj64T_8d5XdUte-39aAZY"/>
                  <div className="absolute top-4 left-4 bg-tertiary text-on-tertiary px-3 py-1 rounded-full text-xs font-bold">Mumbai</div>
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold mb-3">Project Luminosity</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Mapping 400+ broken streetlights across Dharavi led to a city-wide lighting overhaul within one month.</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface">person</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold">Anjali Rao</div>
                      <div className="text-xs text-on-surface-variant">Civic Liaison</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Story Card 3 */}
              <div className="bg-surface-container-lowest rounded-[2rem] overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="relative h-64 overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="People collaborating around a digital map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD55_nn0z3BqppfIQ2YNf_c89BZJ3Srrk2g1N9K2l_JWL7vvyYX3b41kg1AMfWsWZaz40R-czyS0TJf_G8ebSCFLMTds6V8IPW0wwsdiz40xeUPGp_5aWX9LQpRRKk7xg2EhVTfU1lxBnsXCLxIR2CeFS4huncmO0SV_aTZlK5kbO1g3rarlW9vwPnMKGJiSTiGJiy_R_m03WKB3chchMdgBokAzFMW7tyyScjAzSKv4TH-dOntmiMPclqaIipbqNdSHa1yHPwPjnU"/>
                  <div className="absolute top-4 left-4 bg-tertiary text-on-tertiary px-3 py-1 rounded-full text-xs font-bold">Pune</div>
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold mb-3">The Ward 12 Revolution</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6">A local housing society used our data to redirect municipal funds to essential water filtration systems.</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface">person</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold">Vikram Joshi</div>
                      <div className="text-xs text-on-surface-variant">Impact Member</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA / Kinetic Assemblage */}
        <section className="py-32 bg-surface overflow-hidden">
          <div className="max-w-7xl mx-auto px-8 relative">
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <h2 className="text-5xl md:text-7xl font-headline font-black text-on-surface tracking-tighter mb-8 leading-tight">
                The Movement <br/>is <span className="text-primary underline decoration-primary/20 underline-offset-8">Kinetic.</span>
              </h2>
              <p className="text-xl text-on-surface-variant mb-12 font-medium">Don&apos;t just witness the change. Be the kinetic force behind it.</p>
              <div className="flex flex-wrap justify-center gap-6">
                <Link href="/register" className="kinetic-gradient text-on-primary px-12 py-5 rounded-2xl font-black text-xl shadow-xl shadow-primary/30 transition-all hover:scale-105 active:scale-95">Download App</Link>
                <Link href="/register" className="bg-on-surface text-surface px-12 py-5 rounded-2xl font-black text-xl hover:bg-on-surface/90 transition-all">Volunteer</Link>
              </div>
            </div>
            {/* Abstract Design Elements */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 px-8 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-outline-variant/15 bg-surface">
        <div className="flex flex-col gap-6">
          <span className="text-lg font-black text-on-surface tracking-tight font-headline">Bharat Kinetic</span>
          <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-xs">
            Empowering the world&apos;s largest democracy through hyper-local civic tech and collective citizen action.
          </p>
          <div className="flex gap-4">
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">public</span></a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">chat</span></a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">campaign</span></a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-bold text-on-surface uppercase tracking-widest">Movement</span>
            <a className="text-on-surface-variant hover:text-secondary underline decoration-2 underline-offset-4 text-sm font-body" href="#">About the Movement</a>
            <a className="text-on-surface-variant hover:text-secondary underline decoration-2 underline-offset-4 text-sm font-body" href="#">Transparency Report</a>
            <a className="text-on-surface-variant hover:text-secondary underline decoration-2 underline-offset-4 text-sm font-body" href="#">Impact Stories</a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-sm font-bold text-on-surface uppercase tracking-widest">Resources</span>
            <a className="text-on-surface-variant hover:text-secondary underline decoration-2 underline-offset-4 text-sm font-body" href="#">Safety &amp; Privacy</a>
            <a className="text-on-surface-variant hover:text-secondary underline decoration-2 underline-offset-4 text-sm font-body" href="#">Citizen Rights</a>
            <a className="text-on-surface-variant hover:text-secondary underline decoration-2 underline-offset-4 text-sm font-body" href="#">Partner Portal</a>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <span className="text-sm font-bold text-on-surface uppercase tracking-widest">Stay Updated</span>
          <div className="flex gap-2">
            <input className="bg-surface-container-low border-none rounded-xl px-4 py-3 text-sm flex-1 focus:ring-2 focus:ring-primary/40" placeholder="Email address" type="email"/>
            <button className="bg-primary text-on-primary p-3 rounded-xl transition-transform active:scale-95">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
          <p className="text-[10px] text-on-surface-variant leading-tight">
            © 2026 Bharat Kinetic. Kinetic Assemblage Movement. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
