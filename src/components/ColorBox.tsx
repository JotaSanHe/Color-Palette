'use client';

import React, { useState } from 'react';

type ColorBoxProps = {
  color: string;
};

const ColorBox: React.FC<ColorBoxProps> = ({ color }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <div 
      className="w-24 h-24 rounded-lg shadow-lg flex items-center justify-center cursor-pointer relative group" 
      style={{ backgroundColor: color }}
      onClick={handleCopy}
    >
      <span className={`transition-opacity duration-200 bg-black bg-opacity-50 text-white text-sm font-bold py-1 px-2 rounded absolute bottom-2 ${copied ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
        {copied ? '¡Copiado!' : color}
      </span>
    </div>
  );
};

export default ColorBox;