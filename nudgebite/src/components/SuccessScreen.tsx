"use client";

import { motion } from "framer-motion";
import { PartyPopper, ArrowRight, Trophy, TrendingUp } from "lucide-react";

type SuccessScreenProps = {
  user: { habitScore: number; currentStreak: number };
  onDashboard: () => void;
};

const cardStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.07)',
  borderRadius: '18px',
  padding: '20px',
  textAlign: 'center',
};

export default function SuccessScreen({ user, onDashboard }: SuccessScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', padding: '0 16px' }}
    >
      {/* Celebration Icon */}
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 15 }}
        style={{
          width: '110px', height: '110px', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(16,185,129,0.08)', border: '2px solid rgba(16,185,129,0.15)',
          boxShadow: '0 0 40px rgba(16,185,129,0.12)',
          marginBottom: '28px',
        }}
      >
        <PartyPopper size={48} color="#10b981" />
      </motion.div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        style={{
          fontSize: '30px', fontWeight: 900, marginBottom: '12px',
          fontFamily: 'Space Grotesk, sans-serif',
          background: 'linear-gradient(135deg, #10b981, #34d399)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}
      >
        Great Choice!
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        style={{ fontSize: '14px', lineHeight: '1.6', color: 'rgba(240,240,245,0.5)', maxWidth: '280px', marginBottom: '32px' }}
      >
        You avoided the craving trap and made a smart decision. Your future self thanks you! 🙌
      </motion.p>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', width: '100%', maxWidth: '280px', marginBottom: '36px' }}
      >
        <div style={cardStyle}>
          <Trophy size={22} color="#f59e0b" style={{ margin: '0 auto 8px' }} />
          <p style={{ fontSize: '28px', fontWeight: 900, fontFamily: 'Space Grotesk, sans-serif', color: '#f0f0f5' }}>{user.currentStreak}</p>
          <p style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(240,240,245,0.3)', marginTop: '4px' }}>Day Streak 🔥</p>
        </div>
        <div style={cardStyle}>
          <TrendingUp size={22} color="#10b981" style={{ margin: '0 auto 8px' }} />
          <p style={{ fontSize: '28px', fontWeight: 900, fontFamily: 'Space Grotesk, sans-serif', color: '#f0f0f5' }}>{user.habitScore}</p>
          <p style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(240,240,245,0.3)', marginTop: '4px' }}>Habit Score 💚</p>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(139,92,246,0.3)' }}
        whileTap={{ scale: 0.97 }}
        onClick={onDashboard}
        style={{
          padding: '16px 40px', fontSize: '15px', fontWeight: 700, fontFamily: 'Inter, sans-serif',
          background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', color: '#fff',
          border: 'none', borderRadius: '14px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: '10px',
          boxShadow: '0 4px 20px rgba(139,92,246,0.25)',
        }}
      >
        Back to Dashboard
        <ArrowRight size={18} />
      </motion.button>
    </motion.div>
  );
}
