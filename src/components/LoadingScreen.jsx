import React from 'react';
import logo from '../assets/logo.png';

const LoadingScreen = ({ onStart }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-transparent p-8">
      <div className="relative mb-16 animate-float flex flex-col items-center">
        <div className="absolute inset-0 blur-[100px] opacity-20 bg-primary rounded-full scale-150"></div>
        <img
          src={logo}
          alt="Linguistic Race Logo"
          className="relative z-10"
          style={{ width: '100%', maxWidth: '380px', height: 'auto', filter: 'drop-shadow(0 0 30px var(--primary-glow))' }}
        />
      </div>

      <div className="relative z-10">
        <button
          className="btn-primary skew-x-[-10deg] shadow-[0_0_40px_var(--primary-glow)] hover:scale-110 active:scale-95 transition-all duration-300"
          onClick={onStart}
          style={{ fontSize: '1.8rem', padding: '20px 80px' }}
        >
          START
        </button>
      </div>
    </div>
  );
};

export default LoadingScreen;
