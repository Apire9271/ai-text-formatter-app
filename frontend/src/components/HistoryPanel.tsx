import React from 'react';
import { FormatResponse } from '../lib/api';

interface HistoryPanelProps {
  history: FormatResponse[];
  onSelectHistoryItem: (item: FormatResponse) => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelectHistoryItem }) => {
  if (history.length === 0) {
    return null;
  }

  return (
    <div className="w-full mt-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Historial</h3>
      <div className="space-y-2">
        {history.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelectHistoryItem(item)}
            className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-blue-300 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate">
                  {item.style}
                </p>
                <p className="text-xs text-gray-500 truncate mt-1">
                  {item.original_text.substring(0, 60)}...
                </p>
              </div>
              <svg
                className="w-5 h-5 text-gray-400 ml-2 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

