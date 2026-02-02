import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 text-center relative overflow-hidden">
      <div className="absolute inset-0 flex justify-center items-center opacity-5 pointer-events-none">
         <span className="text-[10rem] font-black text-white">END</span>
      </div>
      <div className="relative z-10">
        <div className="flex justify-center mb-6 gap-4">
          <div className="w-4 h-4 bg-bauhaus-red"></div>
          <div className="w-4 h-4 bg-bauhaus-yellow rounded-full"></div>
          <div className="w-4 h-4 bg-bauhaus-blue transform rotate-45"></div>
        </div>
        <p className="font-mono text-xs text-gray-500 uppercase tracking-widest">
          Content Source: Wikipedia (CC BY-SA 4.0)
        </p>
      </div>
    </footer>
  );
};

export default Footer;