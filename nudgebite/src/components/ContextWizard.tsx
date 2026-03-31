"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, MapPin, Zap, Wallet, Utensils, Leaf, Drumstick } from "lucide-react";

type ContextWizardProps = {
  onBack: () => void;
  onSubmit: (ctx: any) => void;
};

const TIME_OPTIONS = [
  { label: "Morning", value: "Morning (8:00 AM)", icon: "🌅" },
  { label: "Lunch", value: "Lunch (1:00 PM)", icon: "☀️" },
  { label: "Evening", value: "Evening (5:00 PM)", icon: "🌆" },
  { label: "Dinner", value: "Dinner (7:00 PM)", icon: "🌙" },
  { label: "Late Night", value: "Late Night (11:00 PM)", icon: "🌃" },
];

const LOCATION_OPTIONS = [
  { label: "Dorm", value: "Dorm", icon: "🏠" },
  { label: "Campus", value: "Campus", icon: "🏫" },
  { label: "Library", value: "Library", icon: "📚" },
  { label: "Off-Campus", value: "Off-Campus", icon: "🏙️" },
  { label: "Home", value: "Home", icon: "🏡" },
];

const CRAVING_OPTIONS = [
  { label: "Salty / Greasy", value: "Salty/Greasy", icon: "🍟" },
  { label: "Sweet", value: "Sweet", icon: "🍩" },
  { label: "Fresh / Light", value: "Fresh/Light", icon: "🥗" },
  { label: "Heavy / Filling", value: "Heavy/Filling", icon: "🍔" },
  { label: "Spicy", value: "Spicy", icon: "🌶️" },
];

const pillBase: React.CSSProperties = {
  padding: '9px 18px', borderRadius: '999px', fontSize: '13px', fontWeight: 500,
  cursor: 'pointer', transition: 'all 0.25s', fontFamily: 'Inter, sans-serif',
  border: '1px solid rgba(255,255,255,0.08)', background: 'transparent', color: 'rgba(240,240,245,0.5)',
  display: 'inline-flex', alignItems: 'center', gap: '5px',
};

const pillActive: React.CSSProperties = {
  ...pillBase,
  background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
  borderColor: 'transparent', color: '#fff',
  boxShadow: '0 0 16px rgba(139,92,246,0.3)',
};

const labelStyle: React.CSSProperties = {
  fontSize: '12px', fontWeight: 600, color: 'rgba(240,240,245,0.5)',
  display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px',
};

const btnPrimary: React.CSSProperties = {
  padding: '14px 28px', fontSize: '14px', fontWeight: 700, fontFamily: 'Inter, sans-serif',
  background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', color: '#fff',
  border: 'none', borderRadius: '14px', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
  boxShadow: '0 4px 20px rgba(139,92,246,0.25)', flex: 2,
};

const btnGhost: React.CSSProperties = {
  padding: '14px 20px', fontSize: '14px', fontWeight: 600, fontFamily: 'Inter, sans-serif',
  background: 'transparent', color: 'rgba(240,240,245,0.5)',
  border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', flex: 1,
};



export default function ContextWizard({ onBack, onSubmit }: ContextWizardProps) {
  const [step, setStep] = useState(0);
  const [context, setContext] = useState({
    time: "Late Night (11:00 PM)",
    location: "Dorm",
    hunger: 70,
    budget: 40,
    craving: "Salty/Greasy",
    dietType: "any" as "veg" | "nonveg" | "any",
  });

  const hungerLabel = context.hunger > 66 ? "High" : context.hunger > 33 ? "Medium" : "Low";
  const budgetLabel = context.budget > 66 ? "High" : context.budget > 33 ? "Medium" : "Low";

  const toggleBtnStyle = (active: boolean, type?: string): React.CSSProperties => {
    let bg = 'linear-gradient(135deg, #8b5cf6, #3b82f6)';
    if (type === 'veg') bg = 'linear-gradient(135deg, #22c55e, #10b981)';
    if (type === 'nonveg') bg = 'linear-gradient(135deg, #ef4444, #f97316)';
    return {
      padding: '9px 22px', borderRadius: '999px', fontSize: '13px', fontWeight: 600,
      cursor: 'pointer', transition: 'all 0.3s', fontFamily: 'Inter, sans-serif', border: 'none',
      background: active ? bg : 'transparent',
      color: active ? '#fff' : 'rgba(240,240,245,0.5)',
      boxShadow: active ? '0 0 14px rgba(0,0,0,0.2)' : 'none',
      display: 'inline-flex', alignItems: 'center', gap: '4px',
    };
  };

  const steps = [
    {
      title: "When & Where? ⏰",
      subtitle: "Help us understand your current situation",
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label style={labelStyle}><Clock size={14} /> When are you eating?</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {TIME_OPTIONS.map(opt => (
                <button key={opt.value} onClick={() => setContext({ ...context, time: opt.value })}
                  style={context.time === opt.value ? pillActive : pillBase}>
                  {opt.icon} {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={labelStyle}><MapPin size={14} /> Where are you?</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {LOCATION_OPTIONS.map(opt => (
                <button key={opt.value} onClick={() => setContext({ ...context, location: opt.value })}
                  style={context.location === opt.value ? pillActive : pillBase}>
                  {opt.icon} {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "How Hungry & Budget? 💰",
      subtitle: "Tell us how you're feeling",
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label style={labelStyle}><Zap size={14} /> Hunger Level</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button onClick={() => setContext({ ...context, hunger: 20 })} style={hungerLabel === "Low" ? pillActive : pillBase}>
                😊 Not Hungry
              </button>
              <button onClick={() => setContext({ ...context, hunger: 50 })} style={hungerLabel === "Medium" ? pillActive : pillBase}>
                😐 Medium
              </button>
              <button onClick={() => setContext({ ...context, hunger: 80 })} style={hungerLabel === "High" ? pillActive : pillBase}>
                🤤 Starving
              </button>
            </div>
          </div>
          <div>
            <label style={labelStyle}><Wallet size={14} /> Budget</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button onClick={() => setContext({ ...context, budget: 20 })} style={budgetLabel === "Low" ? pillActive : pillBase}>
                💸 Tight
              </button>
              <button onClick={() => setContext({ ...context, budget: 50 })} style={budgetLabel === "Medium" ? pillActive : pillBase}>
                💵 Normal
              </button>
              <button onClick={() => setContext({ ...context, budget: 80 })} style={budgetLabel === "High" ? pillActive : pillBase}>
                💰 Flexible
              </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "What's the Craving? 🍔",
      subtitle: "Pick what sounds good right now",
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label style={labelStyle}><Utensils size={14} /> Craving Type</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {CRAVING_OPTIONS.map(opt => (
                <button key={opt.value} onClick={() => setContext({ ...context, craving: opt.value })}
                  style={context.craving === opt.value ? pillActive : pillBase}>
                  {opt.icon} {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={labelStyle}>Diet Preference</label>
            <div style={{
              display: 'flex', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '999px', padding: '3px', gap: '2px',
            }}>
              <button onClick={() => setContext({ ...context, dietType: "veg" })} style={toggleBtnStyle(context.dietType === 'veg', 'veg')}>
                <Leaf size={13} /> Veg
              </button>
              <button onClick={() => setContext({ ...context, dietType: "nonveg" })} style={toggleBtnStyle(context.dietType === 'nonveg', 'nonveg')}>
                <Drumstick size={13} /> Non-Veg
              </button>
              <button onClick={() => setContext({ ...context, dietType: "any" })} style={toggleBtnStyle(context.dietType === 'any')}>
                Any
              </button>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const currentStep = steps[step];
  const isLastStep = step === steps.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onSubmit({ time: context.time, location: context.location, hunger: hungerLabel, budget: budgetLabel, craving: context.craving, dietType: context.dietType });
    } else {
      setStep(s => s + 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
      style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      {/* Progress bar */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '24px' }}>
        {steps.map((_, i) => (
          <div key={i} style={{
            height: '3px', borderRadius: '4px', flex: 1, transition: 'all 0.5s',
            background: i <= step ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(255,255,255,0.06)',
            boxShadow: i <= step ? '0 0 12px rgba(139,92,246,0.3)' : 'none',
          }} />
        ))}
      </div>

      {/* Title */}
      <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, fontFamily: 'Space Grotesk, sans-serif', color: '#f0f0f5', marginBottom: '4px' }}>
          {currentStep.title}
        </h2>
        <p style={{ fontSize: '13px', color: 'rgba(240,240,245,0.35)', marginBottom: '24px' }}>
          {currentStep.subtitle}
        </p>
      </motion.div>

      {/* Body */}
      <motion.div key={`body-${step}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }} style={{ flex: 1 }}>
        {currentStep.content}
      </motion.div>

      {/* Nav */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={step === 0 ? onBack : () => setStep(s => s - 1)} style={btnGhost}>
          <ArrowLeft size={15} /> Back
        </motion.button>
        <motion.button whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(139,92,246,0.3)' }} whileTap={{ scale: 0.97 }}
          onClick={handleNext} style={btnPrimary}>
          {isLastStep ? "🔍 Analyze & Recommend" : "Next"}
          {!isLastStep && <ArrowRight size={15} />}
        </motion.button>
      </div>
    </motion.div>
  );
}
