import React, { useState } from 'react';
import { History, Star } from 'lucide-react';

const Sidebar = ({ history, onHistoryItemClick, onShowFavorites, isDark = true }) => {
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  const toggleFavorites = () => {
    setShowOnlyFavorites(!showOnlyFavorites);
    onShowFavorites(!showOnlyFavorites);
  };

  return (
    <aside className={`w-84 p-4 border-r overflow-y-auto ${
      isDark 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-200'
    }`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className={`text-xl font-semibold flex items-center gap-2 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          <History className="w-5 h-5" />
          History
        </h2>
        <button
          onClick={toggleFavorites}
          className={`p-2 rounded-lg transition ${
            showOnlyFavorites 
              ? 'bg-yellow-600' 
              : isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
          }`}
          title={showOnlyFavorites ? 'Show all' : 'Show favorites only'}
        >
          <Star className={`w-4 h-4 ${showOnlyFavorites ? 'fill-white text-white' : isDark ? 'text-gray-300' : 'text-gray-600'}`} />
        </button>
      </div>
      
      {history && history.length > 0 ? (
        <ul className="space-y-2">
          {history.map((item) => (
            <li 
              key={item.id} 
              onClick={() => onHistoryItemClick(item.prompt)}
              className={`p-2 rounded-md cursor-pointer transition truncate flex items-center justify-between ${
                isDark 
                  ? 'bg-gray-700 hover:bg-gray-600' 
                  : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
              }`}
              title={item.prompt}
            >
              <span className={`truncate flex-1 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                {item.prompt}
              </span>
              {item.isFavorite && (
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 flex-shrink-0 ml-2" />
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className={isDark ? 'text-gray-400' : 'text-gray-900'}>
          <p>Your prompt history will appear here once you are logged in.</p>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;