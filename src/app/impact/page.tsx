'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { Trophy, TrendingUp, Users, Target, ArrowLeft, Star, HeartHandshake, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function ImpactPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'IMPACT' | 'LEADERBOARD' | 'MOVEMENTS'>('IMPACT');
  
  // Real Data
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock Data for MVP Gamification
  const [leaders, setLeaders] = useState([
    { id: 1, name: 'Anjali Sharma', points: 420, rank: 1, role: 'Citizen Hero' },
    { id: 2, name: 'Vikram Singh', points: 385, rank: 2, role: 'Active Contributor' },
    { id: 3, name: 'Priya Patel', points: 310, rank: 3, role: 'Active Contributor' },
    { id: 4, name: 'Green Earth NGO', points: 890, rank: 1, role: 'Verified NGO' },
    { id: 5, name: 'Clean City Initiative', points: 750, rank: 2, role: 'Verified NGO' },
  ]);

  const [movements, setMovements] = useState([
    { id: 1, title: 'Yamuna River Cleanup Drive', org: 'Green Earth NGO', participants: 124, goal: 200, date: 'Next Sunday' },
    { id: 2, concept: 'Tree Plantation 2026', org: 'Clean City Initiative', participants: 89, goal: 100, date: 'This Weekend' },
  ]);

  useEffect(() => {
    const fetchImpact = async () => {
      try {
        const res = await fetch('/api/complaints?public=true');
        if (res.ok) {
          const data = await res.json();
          // Sort by resolved Date or appreciation
          setComplaints(data.complaints.filter((c: any) => c.status === 'RESOLVED'));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchImpact();
  }, []);

  const handleAppreciate = async (id: string, index: number) => {
    try {
      const res = await fetch(`/api/complaints/${id}/appreciate`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        const updated = [...complaints];
        updated[index].appreciationCount = data.appreciationCount;
        setComplaints(updated);
      } else {
        const errData = await res.json();
        console.error(errData.message || 'Error appreciating');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-background text-text-primary overflow-x-hidden relative flex flex-col pt-24 pb-16 px-6 md:px-12 z-0">
      {/* Background Ambience */}
      <div className="fixed top-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/5 blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-secondary/10 blur-[100px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="max-w-6xl w-full mx-auto mb-10 z-10">
        <button onClick={() => router.back()} className="text-text-muted hover:text-text-primary transition-colors flex items-center gap-2 mb-8 font-bold text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-5xl md:text-7xl font-heading font-black mb-3 text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary">
              Civic Impact
            </h1>
            <p className="text-text-secondary text-xl max-w-2xl font-body">
              Tracking the real-world difference our community is making. Every action generates ripples.
            </p>
          </div>
          
          <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 p-2 bg-surface-container-low rounded-xl border border-border-ghost backdrop-blur-md self-start md:self-auto shrink-0 w-full md:w-auto mt-4 md:mt-0">
            <button 
              onClick={() => setActiveTab('IMPACT')}
              className={`px-5 py-3 rounded-lg font-bold text-sm transition-all whitespace-nowrap flex items-center gap-2 ${activeTab === 'IMPACT' ? 'bg-success text-black shadow-[0_0_20px_rgba(134,254,167,0.4)]' : 'text-text-secondary hover:text-text-primary hover:bg-surface-container-high'}`}
            >
              <Target className="w-4 h-4 shrink-0" /> Live Feed
            </button>
            <button 
              onClick={() => setActiveTab('LEADERBOARD')}
              className={`px-5 py-3 rounded-lg font-bold text-sm transition-all whitespace-nowrap flex items-center gap-2 ${activeTab === 'LEADERBOARD' ? 'bg-primary text-black shadow-[0_0_20px_rgba(112,230,255,0.4)]' : 'text-text-secondary hover:text-text-primary hover:bg-surface-container-high'}`}
            >
              <Trophy className="w-4 h-4 shrink-0" /> VIP Access
            </button>
            <button 
              onClick={() => setActiveTab('MOVEMENTS')}
              className={`px-5 py-3 rounded-lg font-bold text-sm transition-all whitespace-nowrap flex items-center gap-2 ${activeTab === 'MOVEMENTS' ? 'bg-secondary text-white shadow-[0_0_20px_rgba(209,120,255,0.4)]' : 'text-text-secondary hover:text-text-primary hover:bg-surface-container-high'}`}
            >
              <Users className="w-4 h-4 shrink-0" /> Global Drives
            </button>
          </div>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <GlassCard className="p-6 text-center border-t-2 border-t-success/50 relative overflow-hidden group">
            <div className="absolute inset-0 bg-success/5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            <Target className="w-8 h-8 text-success mx-auto mb-4" />
            <div className="text-5xl font-heading font-black text-text-primary mb-2">{(complaints.length * 10) + 1248}</div>
            <div className="text-sm font-bold text-text-secondary uppercase tracking-wider">Issues Resolved</div>
          </GlassCard>
          
          <GlassCard className="p-6 text-center border-t-2 border-t-primary/50 relative overflow-hidden group">
             <div className="absolute inset-0 bg-primary/5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            <TrendingUp className="w-8 h-8 text-primary mx-auto mb-4" />
            <div className="text-5xl font-heading font-black text-text-primary mb-2">45k+</div>
            <div className="text-sm font-bold text-text-secondary uppercase tracking-wider">Civic Points Earned</div>
          </GlassCard>
          
          <GlassCard className="p-6 text-center border-t-2 border-t-secondary/50 relative overflow-hidden group">
             <div className="absolute inset-0 bg-secondary/5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            <HeartHandshake className="w-8 h-8 text-secondary mx-auto mb-4" />
            <div className="text-5xl font-heading font-black text-text-primary mb-2">84</div>
            <div className="text-sm font-bold text-text-secondary uppercase tracking-wider">Active Movements</div>
          </GlassCard>
        </div>

        {/* Content Area */}
        <div className="relative min-h-[500px]">
          
          {/* IMPACT FEED TAB */}
          {activeTab === 'IMPACT' && (
             <motion.div 
               initial={{ opacity: 0, scale: 0.98 }}
               animate={{ opacity: 1, scale: 1 }}
               className="w-full"
             >
               <h2 className="text-3xl font-heading font-bold mb-8">Live Transformations</h2>
               
               {loading ? (
                 <div className="text-center py-20 animate-pulse text-text-muted font-bold text-xl">Syncing global impact data...</div>
               ) : complaints.length === 0 ? (
                 <GlassCard className="text-center py-24 border-dashed border-border-ghost">
                   <div className="text-5xl mb-4 opacity-50">✨</div>
                   <h3 className="text-2xl font-heading mb-2 text-text-secondary">Awaiting First Spark</h3>
                   <p className="text-text-muted">No completed missions yet. Be the first to finalize a cleanup.</p>
                 </GlassCard>
               ) : (
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                   {complaints.map((comp, index) => (
                     <GlassCard key={comp._id} className="p-0 overflow-hidden flex flex-col group border-success/20">
                       <div className="relative h-64 md:h-72 w-full flex overflow-hidden">
                         
                         {/* Before Image */}
                         <div className="w-1/2 h-full relative overflow-hidden">
                           <img src={comp.images.before} alt="Before" className="w-full h-full object-cover grayscale opacity-80" />
                           <div className="absolute inset-0 bg-black/40"></div>
                           <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded text-xs font-bold tracking-widest uppercase">BEFORE</div>
                         </div>
                         
                         {/* Separation Line */}
                         <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white/50 backdrop-blur-md z-10 shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>
                         
                         {/* After Image */}
                         <div className="w-1/2 h-full relative overflow-hidden">
                           <img src={comp.images.after} alt="After" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                           <div className="absolute top-4 right-4 bg-success text-black px-3 py-1 rounded shadow-[0_0_15px_rgba(134,254,167,0.5)] text-xs font-bold tracking-widest uppercase">AFTER ✨</div>
                         </div>
                         
                       </div>
                       
                       <div className="p-6 bg-surface/80 backdrop-blur-md flex-1 flex flex-col justify-between">
                         <div className="mb-6">
                           <h3 className="text-2xl font-heading font-bold mb-2 text-text-primary capitalize">{comp.title || comp.category}</h3>
                           <p className="text-sm text-text-secondary flex items-start gap-2 line-clamp-2">
                             <MapPin className="w-4 h-4 shrink-0 text-success mt-0.5" />
                             {comp.address}
                           </p>
                           
                           <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
                             <span className="bg-surface-container-high px-3 py-1.5 rounded-lg text-text-secondary border border-border-ghost">
                               Reported by <strong className="text-text-primary">{comp.citizenId?.name || 'Citizen'}</strong>
                             </span>
                             <span className="bg-success/10 px-3 py-1.5 rounded-lg text-success border border-success/20">
                               Fixed by <strong className="text-black bg-success px-2 py-0.5 rounded ml-1">{comp.assignedNGOId?.name || 'NGO'}</strong>
                             </span>
                           </div>
                         </div>
                         
                         <GlassButton 
                           variant="secondary" 
                           className="w-full group/btn hover:!bg-primary/10 hover:!border-primary/50 transition-all font-black gap-2"
                           onClick={() => handleAppreciate(comp._id, index)}
                         >
                           <Trophy className="w-4 h-4 text-text-muted group-hover/btn:text-primary transition-colors" />
                           Appreciate Action ({comp.appreciationCount || 0})
                         </GlassButton>
                       </div>
                     </GlassCard>
                   ))}
                 </div>
               )}
             </motion.div>
          )}

          {/* LEADERBOARD TAB */}
          {activeTab === 'LEADERBOARD' && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-10"
            >
              {/* Citizens Panel */}
              <div>
                <h3 className="text-2xl font-heading font-bold mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center border border-primary/30">1</span>
                  Top Citizens
                </h3>
                <div className="flex flex-col gap-4">
                  {leaders.filter(l => l.role.includes('Citizen') || l.role.includes('Contributor')).map((leader, i) => (
                    <GlassCard key={leader.id} className={`p-4 flex items-center gap-4 ${i === 0 ? '!border-primary/50 bg-primary/5 shadow-[0_0_30px_rgba(112,230,255,0.1)] relative overflow-hidden' : ''}`}>
                      {i === 0 && <div className="absolute right-0 top-0 bottom-0 w-2 bg-primary"></div>}
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-heading font-bold text-xl ${i === 0 ? 'bg-primary text-black' : 'bg-surface-container-high text-text-secondary'}`}>
                        {leader.rank}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-lg">{leader.name}</h4>
                        <p className="text-xs text-text-secondary uppercase tracking-wider">{leader.role}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-heading font-black text-primary">{leader.points}</div>
                        <div className="text-xs text-text-muted tracking-widest uppercase">PTS</div>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>

              {/* NGOs Panel */}
              <div>
                <h3 className="text-2xl font-heading font-bold mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-secondary/20 text-secondary flex items-center justify-center border border-secondary/30">2</span>
                  Top Organizations
                </h3>
                <div className="flex flex-col gap-4">
                  {leaders.filter(l => l.role.includes('NGO')).map((leader, i) => (
                    <GlassCard key={leader.id} className={`p-4 flex items-center gap-4 ${i === 0 ? '!border-secondary/50 bg-secondary/5 shadow-[0_0_30px_rgba(209,120,255,0.1)] relative overflow-hidden' : ''}`}>
                      {i === 0 && <div className="absolute right-0 top-0 bottom-0 w-2 bg-secondary"></div>}
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-heading font-bold text-xl ${i === 0 ? 'bg-secondary text-white' : 'bg-surface-container-high text-text-secondary'}`}>
                        {leader.rank}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-lg">{leader.name}</h4>
                        <p className="text-xs text-text-secondary uppercase tracking-wider">{leader.role}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-heading font-black text-secondary">{leader.points}</div>
                        <div className="text-xs text-text-muted tracking-widest uppercase">IMPACT</div>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* MOVEMENTS TAB */}
          {activeTab === 'MOVEMENTS' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
               <div className="flex justify-between items-center mb-8">
                 <h2 className="text-3xl font-heading font-bold">Active Community Drives</h2>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {movements.map((movement) => (
                   <GlassCard key={movement.id} className="p-0 overflow-hidden flex flex-col relative group">
                     <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent pointer-events-none transition-opacity group-hover:opacity-100 opacity-0 z-0"/>
                     
                     <div className="h-2 w-full bg-surface-container-low">
                       <div className="h-full bg-secondary shadow-[0_0_10px_rgba(209,120,255,0.5)] transition-all duration-1000" style={{ width: `${(movement.participants / movement.goal) * 100}%` }}></div>
                     </div>
                     
                     <div className="p-8 flex-1 flex flex-col z-10">
                       <div className="flex justify-between items-start mb-6">
                         <span className="text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
                           {movement.date}
                         </span>
                       </div>
                       
                       <h3 className="text-2xl font-heading font-bold mb-2">{movement.title || movement.concept}</h3>
                       <p className="text-text-secondary mb-10 text-lg">Organized by <span className="font-bold text-text-primary bg-surface-container-high px-2 py-0.5 rounded">{movement.org}</span></p>
                       
                       <div className="mt-auto flex items-end justify-between">
                         <div>
                           <div className="text-4xl font-heading font-black text-text-primary mb-1">{movement.participants}</div>
                           <div className="text-sm font-bold text-text-muted uppercase tracking-wider">Volunteers (Goal: {movement.goal})</div>
                         </div>
                         <GlassButton variant="primary" className="py-3 px-8 shadow-[0_0_20px_rgba(112,230,255,0.3)] gap-2 text-sm">
                           <Target className="w-5 h-5"/> Pledge
                         </GlassButton>
                       </div>
                     </div>
                   </GlassCard>
                 ))}
               </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
