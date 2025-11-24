import React from 'react';

interface TextInputPanelProps {
  text: string;
  onTextChange: (text: string) => void;
}

export const TextInputPanel: React.FC<TextInputPanelProps> = ({ text, onTextChange }) => {
  return (
    <div className="w-full">
      <label htmlFor="text-input" className="block text-sm font-medium text-gray-700 mb-2">
        Texto Original
      </label>
      <textarea
        id="text-input"
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder="Pega o escribe aquí el texto que deseas formatear..."
        className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
      />
      <p className="mt-2 text-sm text-gray-500">
        {text.length} caracteres
      </p>
    </div>
  );
};

