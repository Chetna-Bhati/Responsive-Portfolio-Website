import React from 'react';

export const BackgroundGlow = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Subtle Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
      
      {/* Top Right Main Purple-to-Magenta Blob */}
      <div className="absolute -top-[15%] -right-[10%] w-[650px] h-[650px] rounded-full bg-gradient-to-br from-[#7C3AED]/20 to-[#D946EF]/25 blur-[130px] animate-pulse-glow"></div>
      
      {/* Mid Left Deep Violet Blob */}
      <div className="absolute top-[40%] -left-[15%] w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-[#7C3AED]/15 to-[#38EF7D]/10 blur-[140px]"></div>
      
      {/* Bottom Right Cyan/Teal Glow */}
      <div className="absolute -bottom-[10%] right-[15%] w-[600px] h-[600px] rounded-full bg-gradient-to-t from-[#D946EF]/15 to-[#00D9C0]/15 blur-[150px]"></div>
    </div>
  );
};

export default BackgroundGlow;
