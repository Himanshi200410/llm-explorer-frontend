import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ComparisonChart = ({ geminiMetrics, cohereMetrics, openRouterMetrics, isDark = true }) => {
  const data = [
    {
      name: 'Response Time (ms)',
      Gemini: geminiMetrics?.responseTime || 0,
      Cohere: cohereMetrics?.responseTime || 0,
      OpenRouter: openRouterMetrics?.responseTime || 0,
    },
    {
      name: 'Word Count',
      Gemini: geminiMetrics?.wordCount || 0,
      Cohere: cohereMetrics?.wordCount || 0,
      OpenRouter: openRouterMetrics?.wordCount || 0,
    },
  ];

  return (
    <div className={`rounded-xl p-6 border ${
      isDark 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-200 shadow-md'
    }`}>
      <h3 className={`text-lg font-semibold mb-4 ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>📊 Performance Comparison</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} 
          />
          <XAxis 
            dataKey="name" 
            stroke={isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.6)'} 
            tick={{fontSize: 12, fill: isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)'}} 
          />
          <YAxis 
            stroke={isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.6)'} 
            tick={{fill: isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)'}}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: isDark ? 'rgba(31, 41, 55, 0.95)' : 'rgba(255, 255, 255, 0.95)', 
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'}`,
              borderRadius: '8px',
              color: isDark ? 'white' : 'black'
            }} 
          />
          <Legend wrapperStyle={{color: isDark ? 'white' : 'black'}} />
          <Bar dataKey="Gemini" fill="#4285f4" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Cohere" fill="#39c0ba" radius={[8, 8, 0, 0]} />
          <Bar dataKey="OpenRouter" fill="#ff6b6b" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ComparisonChart;
