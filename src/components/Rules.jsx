import React from 'react';

const Rules = ({ onBack }) => {
  const rulesList = [
    "Only valid dictionary words are allowed.",
    "Previously used words cannot be repeated.",
    "Each round has a limited amount of time.",
    "If the word doesn't meet the condition, you won't advance.",
    "The total weight of the word determines your score.",
    "First driver to reach the finish line wins."
  ];

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-8 py-16">
      <div className="glass p-12 max-w-2xl w-full relative">
        <button onClick={onBack} className="absolute top-4 left-4 text-text-dim hover:text-white font-black italic tracking-widest">← GO BACK</button>
        
        <h2 className="text-4xl font-black mb-8 text-center neon-text-primary uppercase italic tracking-widest">COMPETITION RULES</h2>
        
        <div className="space-y-6">
          {rulesList.map((rule, index) => (
            <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/5 skew-x-[-10deg]">
              <span className="text-primary font-black text-xl">{index + 1}.</span>
              <p className="text-lg text-text-dim leading-relaxed font-medium italic">{rule}</p>
            </div>
          ))}
        </div>

        <button 
          className="btn-primary w-full mt-12 skew-x-[-10deg]"
          onClick={onBack}
        >
          UNDERSTOOD
        </button>
      </div>
    </div>
  );
};

export default Rules;
