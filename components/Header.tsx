import React from 'react';
import { RotateCw } from 'lucide-react';

interface HeaderProps {
  onShuffle: () => void;
}

const Header: React.FC<HeaderProps> = ({ onShuffle }) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#121212]/90 backdrop-blur-md border-b-2 border-bauhaus-border">
      <div className="max-w-2xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Constructivist Logo */}
        <div 
          className="flex items-center cursor-pointer group select-none" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="flex mr-4 gap-1">
             <div className="w-3 h-8 bg-bauhaus-blue"></div>
             <div className="w-3 h-8 bg-bauhaus-red rounded-full"></div>
             <div className="w-3 h-8 bg-bauhaus-yellow" style={{clipPath: 'polygon(0 0, 100% 0, 50% 100%)'}}></div>
          </div>
          <div className="flex flex-col">
            <span className="font-sans text-2xl font-bold uppercase tracking-widest text-white leading-none">
              Wikimitri
            </span>
            <span className="text-[10px] font-mono text-bauhaus-yellow mt-1">
              ARCHIVE_OF_ODDITIES
            </span>
          </div>
        </div>

        {/* Actions */}
        <button
          onClick={onShuffle}
          className="p-3 border-2 border-bauhaus-text bg-transparent hover:bg-bauhaus-text hover:text-bauhaus-bg text-white transition-all duration-200 shadow-[4px_4px_0px_0px_#FFD93D] active:translate-y-1 active:shadow-none"
          title="Shuffle Feed"
          aria-label="Shuffle Articles"
        >
          <RotateCw className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;