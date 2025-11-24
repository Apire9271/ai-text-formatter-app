import React, { useState } from 'react';
import { TextInputPanel } from './components/TextInputPanel';
import { StyleSelector, STYLES } from './components/StyleSelector';
import { ResultPanel } from './components/ResultPanel';
import { HistoryPanel } from './components/HistoryPanel';
import { formatText, FormatResponse } from './lib/api';

const MAX_HISTORY = 5;

function App() {
  const [originalText, setOriginalText] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<string>(STYLES[0]);
  const [formattedText, setFormattedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<FormatResponse[]>([]);

  const handleFormat = async () => {
    if (!originalText.trim()) {
      setError('Por favor, ingresa un texto para formatear');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await formatText({
        text: originalText,
        style: selectedStyle,
      });

      setFormattedText(response.formatted_text);
      
      // Agregar al historial (máximo 5 elementos)
      setHistory((prev) => {
        const newHistory = [response, ...prev];
        return newHistory.slice(0, MAX_HISTORY);
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al formatear el texto');
      setFormattedText('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistoryItem = (item: FormatResponse) => {
    setOriginalText(item.original_text);
    setSelectedStyle(item.style);
    setFormattedText(item.formatted_text);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            AI Text Formatter
          </h1>
          <p className="text-gray-600">
            Transforma tu texto en distintos estilos con inteligencia artificial
          </p>
        </header>

        <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
          <TextInputPanel text={originalText} onTextChange={setOriginalText} />
          
          <StyleSelector
            selectedStyle={selectedStyle}
            onStyleChange={setSelectedStyle}
          />

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          <button
            onClick={handleFormat}
            disabled={isLoading || !originalText.trim()}
            className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Formateando...' : 'Formatear Texto'}
          </button>

          <ResultPanel formattedText={formattedText} isLoading={isLoading} />

          <HistoryPanel
            history={history}
            onSelectHistoryItem={handleSelectHistoryItem}
          />
        </div>

        <footer className="text-center mt-8 text-gray-600 text-sm">
          <p>Desarrollado con FastAPI, React, TypeScript y Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

