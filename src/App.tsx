import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockStories } from './data/mockStories';
import type { Story } from './data/mockStories';
import { Sparkles, Heart, Radio, MapPin, Star, Quote, Globe, Share, Share2, Wifi } from 'lucide-react';

// Formate HH:MM sans secondes pour les événements statiques
function formatStaticTime(date: Date) {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}
// Formate HH:MM:SS pour le live clock
function formatLiveTime(date: Date) {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
}
// Recalcule les heures de la timeline autour de l'heure actuelle (90 min d'écart)
function buildRelativeTimeline(timeline: Story['timeline']) {
  const now = new Date();
  const activeIndex = timeline.findIndex(e => e.isActive);
  if (activeIndex === -1) return timeline;
  const INTERVAL_MS = 90 * 60 * 1000; // 90 minutes
  return timeline.map((event, i) => {
    const offset = (i - activeIndex) * INTERVAL_MS;
    return { ...event, time: formatStaticTime(new Date(now.getTime() + offset)) };
  });
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [story] = useState<Story>(() => {
    const raw = mockStories[Math.floor(Math.random() * mockStories.length)];
    return { ...raw, timeline: buildRelativeTimeline(raw.timeline) };
  });
  const [liveTime, setLiveTime] = useState(() => formatLiveTime(new Date()));

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const clock = setInterval(() => setLiveTime(formatLiveTime(new Date())), 1000);
    return () => clearInterval(clock);
  }, []);

  return (
    <div className="min-h-screen w-full bg-maw-navy-dark overflow-x-hidden font-sans">
      {/* Background Layers */}
      <div className="fixed inset-0 maw-gradient pointer-events-none" />
      <div className="fixed inset-0 star-burst pointer-events-none" />

      {/* Main Content Container (Mobile Centered) */}
      <div className="relative z-10 max-w-[430px] mx-auto min-h-screen flex flex-col">

        {/* Splash Screen */}
        <AnimatePresence>
          {showSplash && (
            <motion.div
              className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-maw-navy-dark"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            >
              <div className="absolute inset-0 star-burst pointer-events-none" />
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
                className="relative z-10 flex flex-col items-center gap-8"
              >
                <motion.div
                  animate={{ filter: ['drop-shadow(0 0 10px #FFD700)', 'drop-shadow(0 0 30px #FFD700)', 'drop-shadow(0 0 10px #FFD700)'] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                    <path d="M60 10L68 45H105L75 65L85 100L60 80L35 100L45 65L15 45H52L60 10Z" fill="#FFD700" />
                    <path d="M10 110Q60 110 105 45" stroke="#FFD700" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </motion.div>
                <div className="text-center">
                  <h1 className="text-4xl font-black text-white mb-1 uppercase tracking-tight">Make-A-Wish<span className="text-maw-star">®</span></h1>
                  <p className="text-maw-star font-bold tracking-[0.3em] uppercase text-xs">Story-Scryer</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Application */}
        {!showSplash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex flex-col"
          >
            {/* Header */}
            <header className="sticky top-0 z-40 w-full maw-glass-navy border-b border-white/10 px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Star size={20} className="text-maw-star fill-maw-star" />
                  <span className="text-sm font-black tracking-tight text-white uppercase">Story-Scryer</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-maw-red/20 border border-maw-red/30">
                  <span className="relative flex h-2 w-2">
                    <motion.span className="absolute h-full w-full rounded-full bg-maw-red" animate={{ scale: [1, 2.5, 1], opacity: [0.8, 0, 0.8] }} transition={{ duration: 2, repeat: Infinity }} />
                    <span className="relative rounded-full h-2 w-2 bg-maw-red" />
                  </span>
                  <Wifi size={10} className="text-maw-red" />
                  <span className="text-[9px] font-black text-white tracking-widest uppercase">Live Connection</span>
                </div>
              </div>
            </header>

            <main className="flex-1 pb-12">
              {/* Hero Section */}
              <section className="mx-4 mt-6 rounded-[2rem] overflow-hidden relative">
                <div className="aspect-[4/5] relative w-full">
                  <img src={story.heroImage} alt={story.childName} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-maw-navy via-transparent to-black/30" />

                  <div className="absolute top-5 left-5 flex flex-col gap-2">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-maw-red">
                      <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      <span className="text-[10px] font-black text-white tracking-widest uppercase">Broadcast Live</span>
                    </div>
                  </div>

                  <motion.button
                    className="absolute bottom-20 right-5 w-14 h-14 rounded-full bg-maw-red flex items-center justify-center border-2 border-white/20"
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart size={28} className="text-white fill-white" />
                  </motion.button>

                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-2 text-white/80 mb-1">
                      <MapPin size={14} className="text-maw-star" />
                      <span className="text-xs font-medium tracking-wide uppercase">{story.location}</span>
                    </div>
                    <h2 className="text-3xl font-black text-white leading-tight">Witness the Magic.</h2>
                  </div>
                </div>
              </section>

              {/* Wish Card */}
              <section className="mx-4 mt-6 relative z-20">
                <div className="maw-glass rounded-[2.5rem] p-8 relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 rounded-[2.5rem] pointer-events-none"
                    animate={{ boxShadow: ['inset 0 0 30px rgba(255,215,0,0.05)', 'inset 0 0 80px rgba(255,215,0,0.15)', 'inset 0 0 30px rgba(255,215,0,0.05)'] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-maw-star bg-maw-navy">
                        <img src={story.heroImage} alt="" className="w-full h-full object-cover scale-150" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-2xl font-black text-white">{story.childName}</h3>
                          <span className="bg-maw-star/20 text-maw-star text-[10px] font-black px-2 py-0.5 rounded-full border border-maw-star/30">AGE {story.childAge}</span>
                        </div>
                        <p className="text-white/50 text-[10px] font-black uppercase tracking-widest mt-1">Official Wish Kid</p>
                      </div>
                    </div>
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Sparkles size={16} className="text-maw-star" />
                        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-maw-star">The Wish</span>
                      </div>
                      <h4 className="text-xl font-bold text-white leading-snug">{story.wish}</h4>
                      <div className="relative pt-6">
                        <Quote className="absolute top-0 left-0 text-maw-star/20 w-12 h-12" />
                        <p className="text-lg font-medium italic text-white/80 leading-relaxed pl-4">{story.wishQuote}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Timeline */}
              <section className="mx-4 mt-12">
                <div className="flex items-center gap-3 mb-8 px-2">
                  <div className="w-10 h-10 rounded-xl bg-maw-navy flex items-center justify-center border border-white/10">
                    <Radio size={20} className="text-maw-star" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white leading-none mb-1 uppercase tracking-tight">Live Experience</h3>
                    <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Real-Time Updates</p>
                  </div>
                </div>
                <div className="relative pl-8 space-y-12">
                  <div className="absolute left-3 top-0 bottom-0 w-1 bg-white/5 rounded-full" />
                  {story.timeline.map((event) => (
                    <div key={event.id} className={`relative ${event.isActive ? 'opacity-100' : 'opacity-30'}`}>
                      <div className="absolute -left-[25px] top-0 flex items-center justify-center w-5 h-5">
                        {event.isActive ? (
                          <motion.div
                            className="w-5 h-5 rounded-full bg-maw-star flex items-center justify-center"
                            animate={{ scale: [1, 1.4, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <div className="w-2 h-2 rounded-full bg-maw-navy" />
                          </motion.div>
                        ) : (
                          <div className="w-3 h-3 rounded-full bg-white/20" />
                        )}
                      </div>
                      <div>
                        <span className="text-[11px] font-black tracking-widest uppercase mb-2 block text-white/40">
                          {event.isActive ? liveTime : event.time}
                        </span>
                        <div className={`p-5 rounded-3xl ${event.isActive ? 'maw-glass-gold border border-maw-star/40' : 'bg-white/5 border border-white/10'}`}>
                          <div className="flex items-start gap-4">
                            <span className="text-3xl">{event.emoji}</span>
                            <p className="text-sm leading-relaxed text-white/80">{event.event}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </main>

            {/* Footer */}
            <footer className="mt-8 pb-12 px-6">
              <div className="maw-glass-navy rounded-[2rem] p-8 text-center border border-white/5">
                <div className="flex justify-center mb-6">
                  <Star size={40} className="text-maw-star/30" />
                </div>
                <h4 className="text-xl font-black text-white mb-2 uppercase tracking-tight">Make-A-Wish<span className="text-maw-star">®</span></h4>
                <p className="text-sm text-white/50 mb-8 font-medium italic">"{story.sponsorTagline}"</p>
                <div className="flex flex-col gap-4 items-center mb-10">
                  <button className="w-full py-4 rounded-2xl bg-maw-red text-white font-black text-xs uppercase tracking-widest border-2 border-white/10">
                    Support This Dream
                  </button>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10"><Globe size={16} className="text-white/60" /></div>
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10"><Share size={16} className="text-white/60" /></div>
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10"><Share2 size={16} className="text-white/60" /></div>
                  </div>
                </div>
                <p className="text-[9px] text-white/20 uppercase tracking-[0.2em] font-black">© 2026 Make-A-Wish Foundation of America</p>
              </div>
            </footer>

            {/* Disclaimer */}
            <div className="mx-6 mb-10 mt-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <p className="text-center text-[10px] font-bold uppercase tracking-widest text-white/30 leading-relaxed">
                ⚠️ Prototype académique — Projet Marketing
              </p>
              <p className="mt-1 text-center text-[9px] text-white/20 leading-relaxed">
                Cette application est un prototype fictif réalisé dans le cadre d'un projet marketing
                universitaire (ISEG / Programme ERASMUS, 2025–2026). Elle n'est en aucun cas affiliée,
                approuvée ou mandatée par la Make-A-Wish Foundation® ou l'une de ses filiales.
                Les histoires, personnages et données présentés sont entièrement fictifs et à titre
                illustratif uniquement. Aucune collecte de fonds n'est effectuée via cette interface.
              </p>
              <p className="mt-2 text-center text-[9px] text-white/15 tracking-wide">
                Make-A-Wish® est une marque déposée de la Make-A-Wish Foundation of America.
                Developed for educational purposes only · Not for commercial use
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
