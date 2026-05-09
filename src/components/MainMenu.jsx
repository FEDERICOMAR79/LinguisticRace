import React from 'react';

const MainMenu = ({ onNavigate }) => {
  const menuItems = [
    { id: 'game', label: 'PLAY DEMO', desc: 'Compete against bots now' },
    { id: 'rules', label: 'RULES', desc: 'Learn how to play' },
    { id: 'tutorial', label: 'TUTORIAL', desc: 'Step by step guide' }
  ];

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center py-16">
      <h2 className="text-4xl font-black mb-16 text-white tracking-[0.4em] italic uppercase drop-shadow-[0_0_20px_var(--primary-glow)]">MAIN MENU</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8 max-w-6xl w-full">
        {menuItems.map((item) => (
          <button 
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className="glass p-8 flex flex-col items-center group hover:scale-105 transition-all duration-300 border-opacity-20 hover:border-primary skew-x-[-5deg]"
          >
            <div className={`w-16 h-16 mb-6 rounded-full flex items-center justify-center transition-all duration-300 
              ${item.id === 'game' ? 'bg-primary text-black group-hover:shadow-[0_0_30px_var(--primary-glow)]' : 'bg-white/5 text-white'}`}>
              {item.id === 'game' ? '▶' : item.id === 'rules' ? '☰' : '🎓'}
            </div>
            <h3 className="text-2xl font-black mb-2 group-hover:text-primary transition-colors italic uppercase">{item.label}</h3>
            <p className="text-text-dim text-sm text-center font-medium italic">{item.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MainMenu;
