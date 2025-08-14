'use client';

import { useState } from 'react';
import ColorBox from '@/components/ColorBox';

const getRandomHexColor = () => {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
};

export default function Home() {
  const [colors, setColors] = useState<string[]>(['#6EE7B7', '#34D399', '#059669', '#047857', '#065F46']);

  const generatePalette = () => {
    const newColors: string[] = [];
    for (let i = 0; i < 5; i++) {
      newColors.push(getRandomHexColor());
    }
    setColors(newColors);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
      <h1 className="text-6xl font-bold mb-8">Generador de Paletas de Colores</h1>
      <p className="text-xl mb-8">
        ¡Haz clic en el botón para generar una nueva paleta de colores!
      </p>
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full transition-colors duration-200 mb-8"
        onClick={generatePalette}
      >
        Generar Paleta
      </button>

      <div className="flex space-x-4">
        {colors.map((color, index) => (
          <ColorBox key={index} color={color} />
        ))}
      </div>
    </div>
  );
}