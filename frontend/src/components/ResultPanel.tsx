import React, { useState } from 'react';

interface ResultPanelProps {
  formattedText: string;
  isLoading?: boolean;
}

export const ResultPanel: React.FC<ResultPanelProps> = ({ formattedText, isLoading }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Resultado
        </label>
        <div className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center">
          <div className="text-gray-500">Formateando texto...</div>
        </div>
      </div>
    );
  }

  if (!formattedText) {
    return null;
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <label className="block text-sm font-medium text-gray-700">
          Texto Formateado
        </label>
        <button
          onClick={handleCopy}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
        >
          {copied ? '✓ Copiado' : 'Copiar'}
        </button>
      </div>
      <div className="w-full min-h-48 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 whitespace-pre-wrap">
        {formattedText}
      </div>
      <p className="mt-2 text-sm text-gray-500">
        {formattedText.length} caracteres
      </p>
    </div>
  );
};

