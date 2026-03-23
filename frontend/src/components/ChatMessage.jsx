import { Volume2, VolumeX, User, Bot } from 'lucide-react';
import clsx from 'clsx';
import { useState } from 'react';

export default function ChatMessage({ message, language }) {
  const isUser = message.role === 'user';
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayAudio = () => {
    if (!window.speechSynthesis) {
        alert("Your browser does not support local Text-to-Speech.");
        return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }
    // Strip markdown symbols so it sounds natural
    const cleanText = message.content.replace(/[*_#`~\\[\\]]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    let targetLang = 'en-IN';
    if (language === 'Hindi') targetLang = 'hi-IN';
    else if (language === 'Gujarati') targetLang = 'gu-IN';
    else if (language === 'Hinglish') targetLang = 'hi-IN';
    
    utterance.lang = targetLang;

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      let voice = voices.find(v => v.lang === targetLang || v.lang.replace('_', '-') === targetLang);
      if (!voice) {
        voice = voices.find(v => v.lang.startsWith(targetLang.split('-')[0]));
      }
      if (voice) {
        utterance.voice = voice;
      }
    }

    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };

  return (
    <div className={clsx("flex w-full mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-2 shrink-0 border border-green-200 shadow-sm mt-auto mb-1">
          <Bot size={18} className="text-green-700" />
        </div>
      )}
      
      <div className={clsx(
        "max-w-[80%] rounded-2xl px-4 py-3 shadow-md relative group text-[15px] leading-relaxed",
        isUser 
          ? "bg-gradient-to-br from-green-500 to-green-600 text-white rounded-br-sm" 
          : "bg-white border border-gray-100 text-gray-800 rounded-bl-sm"
      )}>
        {message.imageUrl && (
          <img src={message.imageUrl} alt="Uploaded crop" className="w-full rounded-xl mb-3 object-cover max-h-48 border border-white/20" />
        )}
        
        <p className="whitespace-pre-wrap word-break-words">{message.content}</p>

        {/* Text-to-Speech Button for AI Messages */}
        {!isUser && (
          <button 
            onClick={handlePlayAudio}
            className="mt-2 text-green-600 flex items-center space-x-1 text-xs font-semibold hover:text-green-800 transition-colors bg-green-50 px-2 py-1 rounded-full border border-green-100"
          >
            {isPlaying ? <VolumeX size={14} className="animate-pulse" /> : <Volume2 size={14} />}
            <span>{isPlaying ? 'Stop' : 'Listen Free'}</span>
          </button>
        )}
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center ml-2 shrink-0 border border-blue-200 shadow-sm mt-auto mb-1">
          <User size={18} className="text-blue-700" />
        </div>
      )}
    </div>
  );
}
