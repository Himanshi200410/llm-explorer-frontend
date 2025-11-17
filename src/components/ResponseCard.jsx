import React, { useState } from 'react';
import { Clipboard, Check, Star } from 'lucide-react';
import MetricsCard from './MetricsCard';

const ResponseCard = ({ modelName, response, isLoading, metrics, responseId, isFavorite, onToggleFavorite, isDark = true }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    if (response) {
      navigator.clipboard.writeText(response);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className={`p-3 sm:p-4 rounded-lg shadow-lg flex flex-col ${
      isDark ? 'bg-gray-800' : 'bg-white border border-gray-200'
    }`}>
      {/* Header - Responsive */}
      <div className="flex justify-between items-center mb-2 gap-2">
        <h3 className={`text-base sm:text-lg font-semibold truncate ${
          isDark ? 'text-indigo-400' : 'text-indigo-600'
        }`}>{modelName}</h3>
        
        <div className="flex gap-1 sm:gap-2 flex-shrink-0">
          {responseId && (
            <button
              onClick={() => onToggleFavorite(responseId)}
              className={`p-1.5 sm:p-2 rounded-md transition duration-200 ${
                isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isFavorite ? 'fill-yellow-400 text-yellow-400' : isDark ? 'text-gray-400' : 'text-gray-500'}`} />
            </button>
          )}
          
          <button 
            onClick={handleCopy}
            className={`p-1.5 sm:p-2 rounded-md transition duration-200 disabled:opacity-50 ${
              isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
            }`}
            disabled={!response || isLoading}
          >
            {isCopied ? (
              <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400" />
            ) : (
              <Clipboard className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`} />
            )}
          </button>
        </div>
      </div>
      
      {/* Response Area - Responsive Height and Text */}
      <div className={`p-2 sm:p-3 rounded-md h-64 sm:h-72 md:h-80 overflow-y-auto whitespace-pre-wrap flex-grow text-sm sm:text-base ${
        isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-50 text-gray-800 border border-gray-200'
      }`}>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-full px-2">
            {/* Spinner - Responsive */}
            <div className="relative">
              <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-indigo-600"></div>
              <div className="animate-ping absolute top-0 left-0 rounded-full h-10 w-10 sm:h-12 sm:w-12 border-2 border-indigo-400 opacity-20"></div>
            </div>
            {/* Loading Text - Responsive */}
            <p className={`mt-3 sm:mt-4 text-xs sm:text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Generating response...
            </p>
            {/* Dots animation - Responsive */}
            <div className="flex gap-1 mt-2">
              <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full animate-bounce ${isDark ? 'bg-indigo-400' : 'bg-indigo-600'}`} style={{ animationDelay: '0ms' }}></div>
              <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full animate-bounce ${isDark ? 'bg-indigo-400' : 'bg-indigo-600'}`} style={{ animationDelay: '150ms' }}></div>
              <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full animate-bounce ${isDark ? 'bg-indigo-400' : 'bg-indigo-600'}`} style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        ) : (
          response || (
            <div className="flex flex-col items-center justify-center h-full text-center px-2">
              <svg 
                className={`w-12 h-12 sm:w-16 sm:h-16 mb-2 sm:mb-3 ${isDark ? 'text-gray-600' : 'text-gray-300'}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={1.5} 
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" 
                />
              </svg>
              <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                Response will appear here...
              </p>
            </div>
          )
        )}
      </div>
      
      {/* Metrics */}
      {metrics && !isLoading && (
        <MetricsCard 
          responseTime={metrics.responseTime}
          wordCount={metrics.wordCount}
          charCount={metrics.charCount}
          isDark={isDark}
        />
      )}
    </div>
  );
};

export default ResponseCard;