"use client";

import { motion } from "framer-motion";
import { ArrowRight, Flame, TrendingUp, Zap, History } from "lucide-react";

type DashboardProps = {
  user: { name: string; habitScore: number; currentStreak: number; history: any[] };
  onHungry: () => void;
};

const cardStyle: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(255, 255, 255, 0.07)',
  borderRadius: '16px',
  transition: 'all 0.3s',
};

export default function Dashboard({ user, onHungry }: DashboardProps) {
  const circumference = 2 * Math.PI * 72;
  const offset = circumference - (user.habitScore / 100) * circumference;

  const getScoreLabel = () => {
    if (user.habitScore >= 80) return "Excellent";
    if (user.habitScore >= 60) return "Good";
    if (user.habitScore >= 40) return "Fair";
    return "Needs Work";
  };

  const recentHistory = user.history.slice(-5).reverse();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
      style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      {/* Greeting */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ marginBottom: '28px' }}>
        <p style={{ fontSize: '13px', color: 'rgba(240,240,245,0.5)' }}>Welcome back,</p>
        <h2 style={{ fontSize: '28px', fontWeight: 800, marginTop: '4px', fontFamily: 'Space Grotesk, sans-serif', color: '#f0f0f5' }}>
          {user.name} 👋
        </h2>
      </motion.div>

      {/* Score Ring */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}
      >
        <div style={{ position: 'relative', width: '180px', height: '180px' }}>
          <svg width="180" height="180" viewBox="0 0 180 180" style={{ transform: 'rotate(-90deg)' }}>
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={user.habitScore >= 60 ? '#10b981' : '#f59e0b'} />
                <stop offset="100%" stopColor={user.habitScore >= 60 ? '#34d399' : '#fbbf24'} />
              </linearGradient>
            </defs>
            <circle cx="90" cy="90" r="72" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="8" />
            <motion.circle
              cx="90" cy="90" r="72"
              fill="none" stroke="url(#scoreGrad)" strokeWidth="8" strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.4, delay: 0.4, ease: "easeOut" }}
            />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              style={{ fontSize: '42px', fontWeight: 900, fontFamily: 'Space Grotesk, sans-serif', color: '#f0f0f5' }}
            >
              {user.habitScore}
            </motion.span>
            <span style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px', color: 'rgba(240,240,245,0.3)', marginTop: '2px' }}>
              {getScoreLabel()}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '24px' }}
      >
        {[
          { icon: <Flame size={18} />, value: user.currentStreak, label: "Day Streak", color: '#f59e0b' },
          { icon: <TrendingUp size={18} />, value: user.history.filter(h => h.wasGoodChoice).length, label: "Good Picks", color: '#10b981' },
          { icon: <Zap size={18} />, value: user.history.length, label: "Decisions", color: '#8b5cf6' },
        ].map((stat, i) => (
          <div key={i} style={{ ...cardStyle, padding: '16px 8px', textAlign: 'center' }}>
            <div style={{ color: stat.color, display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>{stat.icon}</div>
            <p style={{ fontSize: '22px', fontWeight: 800, fontFamily: 'Space Grotesk, sans-serif', color: '#f0f0f5' }}>{stat.value}</p>
            <p style={{ fontSize: '10px', color: 'rgba(240,240,245,0.35)', marginTop: '4px', fontWeight: 500 }}>{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Recent History */}
      {recentHistory.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '12px', fontWeight: 600, color: 'rgba(240,240,245,0.5)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
            <History size={13} /> Recent Decisions
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {recentHistory.map((h: any, i: number) => (
              <div key={i} style={{ ...cardStyle, padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: h.wasGoodChoice ? '#10b981' : '#f43f5e' }} />
                  <span style={{ fontSize: '13px', color: 'rgba(240,240,245,0.7)' }}>Decision #{user.history.length - i}</span>
                </div>
                <span style={{
                  padding: '3px 10px', borderRadius: '999px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px',
                  background: h.wasGoodChoice ? 'rgba(16,185,129,0.12)' : 'rgba(244,63,94,0.12)',
                  color: h.wasGoodChoice ? '#10b981' : '#f43f5e',
                  border: `1px solid ${h.wasGoodChoice ? 'rgba(16,185,129,0.2)' : 'rgba(244,63,94,0.2)'}`,
                }}>
                  {h.wasGoodChoice ? '✓ Smart' : '✗ Risky'}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* CTA */}
      <div style={{ marginTop: 'auto', paddingTop: '12px' }}>
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(139,92,246,0.3)' }}
          whileTap={{ scale: 0.97 }}
          onClick={onHungry}
          style={{
            width: '100%', padding: '16px', fontSize: '16px', fontWeight: 700, fontFamily: 'Inter, sans-serif',
            background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', color: '#fff',
            border: 'none', borderRadius: '14px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
            boxShadow: '0 4px 20px rgba(139,92,246,0.25)',
          }}
        >
          🍽️ I'm Hungry
          <ArrowRight size={18} />
        </motion.button>
      </div>
    </motion.div>
  );
}
