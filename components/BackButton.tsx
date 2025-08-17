import React from 'react';

const XIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );

interface BackButtonProps {
    onClick: () => void;
}

export const BackButton: React.FC<BackButtonProps> = ({ onClick }) => {
    return (
        <button 
            onClick={onClick} 
            className="absolute top-4 right-4 z-20 text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-700/70 rounded-full p-2 transition-all duration-200"
            aria-label="Close"
        >
            <XIcon className="w-6 h-6" />
        </button>
    );
};
