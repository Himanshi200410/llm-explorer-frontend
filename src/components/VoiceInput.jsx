import React, { useEffect } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { Mic, MicOff } from 'lucide-react';

const VoiceInput = ({ onTranscript, isDisabled, isDark }) => {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      onTranscript(transcript);
    }
  }, [transcript, onTranscript]);

  if (!browserSupportsSpeechRecognition) {
    return null;
  }

  const toggleListening = () => {
    if (listening) {
      SpeechRecognition.stopListening();
    } else {
      resetTranscript();
      SpeechRecognition.startListening({ continuous: true });
    }
  };

  return (
    <button
      type="button"
      onClick={toggleListening}
      disabled={isDisabled}
      className={`p-3 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
        listening 
          ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
          : isDark 
            ? 'bg-gray-700 hover:bg-gray-600' 
            : 'bg-gray-300 hover:bg-gray-400'
      }`}
      title={listening ? 'Stop recording' : 'Start voice input'}
    >
      {listening ? (
        <MicOff className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-800'}`} />
      ) : (
        <Mic className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-800'}`} />
      )}
    </button>
  );
};

export default VoiceInput;