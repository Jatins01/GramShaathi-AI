import { useState, useEffect } from 'react';
import { Mic, Square } from 'lucide-react';
import clsx from 'clsx';

export default function VoiceInput({ onTranscription, disabled, language = 'English' }) {
  const [isRecording, setIsRecording] = useState(false);
  const [recognitionObj, setRecognitionObj] = useState(null);

  useEffect(() => {
    // Initialize Web Speech API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      
      let speechLang = 'en-IN';
      if (language === 'Hindi' || language === 'Hinglish') speechLang = 'hi-IN';
      if (language === 'Gujarati') speechLang = 'gu-IN';
      
      recognition.lang = speechLang;

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        onTranscription(transcript);
        setIsRecording(false);
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      setRecognitionObj(recognition);
    }
  }, [onTranscription, language]);

  const toggleRecording = () => {
    if (!recognitionObj) {
      alert("Your browser does not support the free Web Speech API. Please try Google Chrome or Edge.");
      return;
    }

    if (isRecording) {
      recognitionObj.stop();
      setIsRecording(false);
    } else {
      recognitionObj.start();
      setIsRecording(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleRecording}
      disabled={disabled}
      className={clsx(
        "p-3 rounded-full flex items-center justify-center transition-all duration-300 relative",
        isRecording 
          ? "bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)] scale-110" 
          : "bg-green-100 text-green-600 hover:bg-green-200",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      {isRecording && (
        <span className="absolute inset-0 rounded-full border-2 border-red-500 animate-ping opacity-75"></span>
      )}
      
      {isRecording ? <Square size={20} className="fill-current" /> : <Mic size={20} />}
    </button>
  );
}
