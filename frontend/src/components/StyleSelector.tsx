import React from 'react';

export const STYLES = [
  'Profesional',
  'Informal / cercano',
  'Resumen corto',
  'Estilo email formal',
  'Estilo tweet (máx. 280 caracteres)',
  'Bullet points',
  'Storytelling / narrativo',
  'Motivacional'
] as const;

export type Style = typeof STYLES[number];

interface StyleSelectorProps {
  selectedStyle: string;
  onStyleChange: (style: string) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onStyleChange }) => {
  return (
    <div className="w-full">
      <label htmlFor="style-select" className="block text-sm font-medium text-gray-700 mb-2">
        Estilo de Formateo
      </label>
      <select
        id="style-select"
        value={selectedStyle}
        onChange={(e) => onStyleChange(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
      >
        {STYLES.map((style) => (
          <option key={style} value={style}>
            {style}
          </option>
        ))}
      </select>
    </div>
  );
};

