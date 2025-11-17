import React from 'react';
import { Clock, FileText, Type } from 'lucide-react';

const MetricsCard = ({ responseTime, wordCount, charCount, isDark = true }) => {
  return (
    <div className={`rounded-lg p-3 mt-3 border ${
      isDark 
        ? 'bg-gray-700/50 border-gray-600' 
        : 'bg-blue-50 border-blue-200'
    }`}>
      <h4 className={`text-xs font-semibold mb-2 ${
        isDark ? 'text-gray-400' : 'text-gray-600'
      }`}>Metrics</h4>
      <div className="grid grid-cols-3 gap-2">
        <div className="flex items-center gap-2">
          <Clock className="w-3 h-3 text-blue-400" />
          <div>
            <p className={`text-[10px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Time</p>
            <p className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {responseTime}ms
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <FileText className="w-3 h-3 text-green-400" />
          <div>
            <p className={`text-[10px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Words</p>
            <p className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {wordCount}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Type className="w-3 h-3 text-purple-400" />
          <div>
            <p className={`text-[10px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Chars</p>
            <p className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {charCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsCard;