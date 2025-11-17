import React from 'react';
import VoiceInput from './VoiceInput';


const PromptInput = ({ prompt, setPrompt, onGenerate, isLoading, onImageSelect, isDark = true }) => {
  return (
    <div className="max-w-3xl mx-auto mb-8">
      <div className="flex items-center space-x-4">
        <textarea
          className={`flex-1 w-full p-3 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none disabled:opacity-50 ${
            isDark 
              ? 'bg-gray-800 text-white' 
              : 'bg-white text-gray-900 border border-gray-300'
          }`}
          rows="1" 
          placeholder="Enter your prompt here..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={isLoading} 
        />
        
        <VoiceInput 
          onTranscript={setPrompt}
          isDisabled={isLoading}
          isDark={isDark}
        />
        
        
        
        <button 
          onClick={onGenerate}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition duration-300 ease-in-out disabled:bg-indigo-400 disabled:cursor-not-allowed"
          disabled={isLoading}
        >
          {isLoading ? 'Generating...' : 'Generate'}
        </button>
      </div>
    </div>
  );
};

export default PromptInput;