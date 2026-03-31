"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ShieldAlert, Shield, ShieldCheck, Star, ChevronDown, ChevronUp, Check, Sparkles, Leaf, Drumstick } from "lucide-react";

type NudgeInterfaceProps = {
  isLoading: boolean;
  nudgeData: { riskLevel: string; riskMessage: string; recommendations: any[] };
  onDecision: (food: any) => void;
  onBack: () => void;
};

const cardBase: React.CSSProperties = {
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.06)',
  borderRadius: '18px',
  padding: '18px',
  transition: 'all 0.3s',
  cursor: 'pointer',
};

export default function NudgeInterface({ isLoading, nudgeData, onDecision, onBack }: NudgeInterfaceProps) {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '24px' }}
      >
        <div style={{ position: 'relative', width: '80px', height: '80px' }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid transparent', borderTopColor: '#8b5cf6', borderRightColor: '#3b82f6', position: 'absolute' }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{ width: '56px', height: '56px', borderRadius: '50%', border: '2px solid transparent', borderTopColor: '#10b981', position: 'absolute', top: '12px', left: '12px' }}
          />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={20} color="#8b5cf6" />
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <motion.p animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: '16px', fontWeight: 600, color: '#f0f0f5' }}>
            AI is thinking...
          </motion.p>
          <p style={{ fontSize: '13px', color: 'rgba(240,240,245,0.35)', marginTop: '8px' }}>
            Finding the best realistic swaps for you
          </p>
        </div>
      </motion.div>
    );
  }

  const getRiskIcon = () => {
    if (nudgeData.riskLevel === "high") return <ShieldAlert size={20} color="#f43f5e" style={{ flexShrink: 0, marginTop: '2px' }} />;
    if (nudgeData.riskLevel === "medium") return <Shield size={20} color="#f59e0b" style={{ flexShrink: 0, marginTop: '2px' }} />;
    return <ShieldCheck size={20} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />;
  };

  const getRiskColor = () => {
    if (nudgeData.riskLevel === "high") return '#f43f5e';
    if (nudgeData.riskLevel === "medium") return '#f59e0b';
    return '#10b981';
  };

  const getRiskLabel = () => {
    if (nudgeData.riskLevel === "high") return '⚠️ High Risk Detected';
    if (nudgeData.riskLevel === "medium") return '⚡ Moderate Risk';
    return '✅ Low Risk — Nice Timing!';
  };

  const riskColor = getRiskColor();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
      style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      {/* Risk Alert */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          ...cardBase,
          display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '18px', cursor: 'default',
          background: `${riskColor}0a`,
          borderColor: `${riskColor}22`,
        }}
      >
        {getRiskIcon()}
        <div>
          <h3 style={{ fontSize: '13px', fontWeight: 700, color: riskColor }}>
            {getRiskLabel()}
          </h3>
          <p style={{ fontSize: '13px', color: 'rgba(240,240,245,0.6)', marginTop: '4px', lineHeight: '1.5' }}>
            {nudgeData.riskMessage}
          </p>
        </div>
      </motion.div>

      {/* Section Title */}
      <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
        style={{ fontSize: '20px', fontWeight: 700, fontFamily: 'Space Grotesk, sans-serif', color: '#f0f0f5', marginBottom: '16px' }}>
        Smart Swaps for You ✨
      </motion.h2>

      {/* Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, overflowY: 'auto', paddingBottom: '8px' }}>
        {nudgeData.recommendations.map((food, i) => {
          const isBest = i === 0;
          const isExpanded = expandedCard === food.id;

          return (
            <motion.div
              key={food.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.1 }}
            >
              <div
                style={{
                  ...cardBase,
                  ...(isBest && {
                    background: 'rgba(16,185,129,0.05)',
                    borderColor: 'rgba(16,185,129,0.15)',
                    boxShadow: '0 0 24px rgba(16,185,129,0.08)',
                  }),
                }}
                onClick={() => setExpandedCard(isExpanded ? null : food.id)}
              >
                {/* Top Row: Best Choice + Veg/Non-Veg Badge */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                  {isBest && (
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: '4px',
                      padding: '4px 12px', borderRadius: '999px', fontSize: '10px', fontWeight: 700,
                      textTransform: 'uppercase', letterSpacing: '0.5px',
                      background: 'rgba(16,185,129,0.12)', color: '#10b981', border: '1px solid rgba(16,185,129,0.2)',
                    }}>
                      <Star size={10} /> Best Choice
                    </span>
                  )}
                  {/* Veg / Non-Veg Badge */}
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: '3px',
                    padding: '3px 10px', borderRadius: '999px', fontSize: '10px', fontWeight: 700,
                    textTransform: 'uppercase', letterSpacing: '0.5px',
                    background: food.isVeg ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                    color: food.isVeg ? '#22c55e' : '#ef4444',
                    border: `1px solid ${food.isVeg ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`,
                  }}>
                    {food.isVeg ? <Leaf size={9} /> : <Drumstick size={9} />}
                    {food.isVeg ? 'Veg' : 'Non-Veg'}
                  </span>
                </div>

                {/* Card Content */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  {/* Food Image */}
                  <div style={{
                    width: '60px', height: '60px', borderRadius: '14px',
                    background: 'rgba(255,255,255,0.04)',
                    flexShrink: 0, overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}>
                    {food.imageUrl ? (
                      <img
                        src={food.imageUrl}
                        alt={food.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' }}>
                        🍽️
                      </div>
                    )}
                  </div>
                  
                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#f0f0f5', lineHeight: '1.3' }}>{food.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '11px', color: 'rgba(240,240,245,0.4)', fontWeight: 500 }}>🔥 {food.calories} cal</span>
                      <span style={{ fontSize: '11px', color: 'rgba(240,240,245,0.4)', fontWeight: 500 }}>⏱ {food.prepTime}</span>
                      <span style={{ fontSize: '11px', color: 'rgba(240,240,245,0.4)', fontWeight: 500 }}>{food.priceRange}</span>
                    </div>
                  </div>

                  {/* Score Circle */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '14px', fontWeight: 900, fontFamily: 'Space Grotesk, sans-serif',
                      background: food.healthScore >= 70 ? 'rgba(16,185,129,0.12)' : food.healthScore >= 40 ? 'rgba(245,158,11,0.12)' : 'rgba(244,63,94,0.12)',
                      color: food.healthScore >= 70 ? '#10b981' : food.healthScore >= 40 ? '#f59e0b' : '#f43f5e',
                      border: `1px solid ${food.healthScore >= 70 ? 'rgba(16,185,129,0.25)' : food.healthScore >= 40 ? 'rgba(245,158,11,0.25)' : 'rgba(244,63,94,0.25)'}`,
                    }}>
                      {food.healthScore}
                    </div>
                    <span style={{ fontSize: '9px', fontWeight: 600, color: 'rgba(240,240,245,0.25)', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      Score
                    </span>
                  </div>
                </div>

                {/* Expand Toggle */}
                <button
                  onClick={(e) => { e.stopPropagation(); setExpandedCard(isExpanded ? null : food.id); }}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
                    marginTop: '12px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.05)',
                    fontSize: '12px', fontWeight: 600, color: 'rgba(240,240,245,0.35)',
                    background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  {isExpanded ? "Hide Details" : "Why this suggestion?"}
                </button>

                {/* Expanded Explanation */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{
                        marginTop: '12px', padding: '16px', borderRadius: '12px',
                        background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.1)',
                      }}>
                        <p style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#8b5cf6', marginBottom: '8px' }}>
                          💡 Why this works for you
                        </p>
                        <p style={{ fontSize: '13px', color: 'rgba(240,240,245,0.7)', lineHeight: '1.6' }}>
                          {food.explanation}
                        </p>
                        <p style={{ fontSize: '12px', color: 'rgba(240,240,245,0.3)', marginTop: '8px', fontStyle: 'italic' }}>
                          {food.description}
                        </p>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02, boxShadow: '0 0 24px rgba(139,92,246,0.3)' }}
                        whileTap={{ scale: 0.97 }}
                        onClick={(e) => { e.stopPropagation(); onDecision(food); }}
                        style={{
                          width: '100%', marginTop: '12px', padding: '12px',
                          background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', color: '#fff',
                          border: 'none', borderRadius: '12px', cursor: 'pointer',
                          fontSize: '14px', fontWeight: 700, fontFamily: 'Inter, sans-serif',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                          boxShadow: '0 4px 16px rgba(139,92,246,0.25)',
                        }}
                      >
                        <Check size={16} /> I&apos;ll choose this
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={onBack}
        style={{
          width: '100%', marginTop: '12px', padding: '12px',
          background: 'transparent', color: 'rgba(240,240,245,0.5)',
          border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', cursor: 'pointer',
          fontSize: '14px', fontWeight: 600, fontFamily: 'Inter, sans-serif',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
        }}
      >
        <ArrowLeft size={15} /> Go Back
      </motion.button>
    </motion.div>
  );
}
