import { useState, useRef, useEffect } from 'react';
import { Send, Image as ImageIcon, X, Loader2, Menu, Plus, MessageSquare, Moon, Sun } from 'lucide-react';
import ChatMessage from '../components/ChatMessage';
import VoiceInput from '../components/VoiceInput';
import { sendChatMessage, analyzeCropImage } from '../utils/api';
import clsx from 'clsx';

const DEFAULT_MESSAGE = { role: 'assistant', content: 'Namaste! I am GramSaathi AI. How can I help you today with farming, schemes, or banking?' };

export default function Chat() {
  const [chatHistory, setChatHistory] = useState(() => {
    const saved = localStorage.getItem('gramsaathi_all_chats');
    if (saved) {
      try { return JSON.parse(saved); } catch(e){}
    }
    const oldSaved = localStorage.getItem('gramsaathi_chats');
    if (oldSaved) {
      try {
        const initialId = 'old_' + Date.now();
        return { [initialId]: { id: initialId, title: 'Previous Chat', messages: JSON.parse(oldSaved) } };
      } catch(e){}
    }
    return {};
  });

  const [currentChatId, setCurrentChatId] = useState(() => {
    const saved = localStorage.getItem('gramsaathi_current_id');
    return saved ? saved : 'chat_' + Date.now();
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    if (chatHistory[currentChatId]) {
      return chatHistory[currentChatId].messages;
    }
    return [DEFAULT_MESSAGE];
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('English');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  
  const messagesEndRef = useRef(null);

  // Sync state whenever history or current id updates
  useEffect(() => {
    localStorage.setItem('gramsaathi_all_chats', JSON.stringify(chatHistory));
    localStorage.setItem('gramsaathi_current_id', currentChatId);
  }, [chatHistory, currentChatId]);

  // Sync current array of messages back to the chat history record
  useEffect(() => {
    setChatHistory(prev => {
      const title = messages.length > 1 ? messages[1].content.slice(0, 25) + '...' : 'New Chat';
      return {
        ...prev,
        [currentChatId]: {
          id: currentChatId,
          title: title,
          messages: messages
        }
      };
    });
  }, [messages, currentChatId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleCreateNewChat = () => {
    const newId = 'chat_' + Date.now();
    setCurrentChatId(newId);
    setMessages([DEFAULT_MESSAGE]);
    setIsSidebarOpen(false);
  };

  const handleSelectChat = (id) => {
    if (chatHistory[id]) {
      setCurrentChatId(id);
      setMessages(chatHistory[id].messages);
      setIsSidebarOpen(false);
    }
  };

  const handleClearAll = () => {
    if (window.confirm("Delete ALL completely saved chats?")) {
       setChatHistory({});
       handleCreateNewChat();
       localStorage.removeItem('gramsaathi_chats'); // clear legacy buffer
    }
  };

  const handleSend = async () => {
    if (!input.trim() && !selectedImage) return;

    const userMessage = input.trim() || 'Please analyze this image.';
    const newUserMsg = { 
      role: 'user', 
      content: userMessage,
      imageUrl: imagePreview
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInput('');
    setIsLoading(true);

    try {
      let responseText = '';
      
      if (selectedImage) {
         const data = await analyzeCropImage(selectedImage, language);
         responseText = data.analysis;
         setSelectedImage(null);
         setImagePreview(null);
      } else {
         const history = messages.filter(m => !m.imageUrl).slice(-4);
         const data = await sendChatMessage(userMessage, language, history);
         responseText = data.response;
      }

      setMessages(prev => [...prev, { role: 'assistant', content: responseText }]);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please check your internet connection and try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleTranscription = (text) => {
    setInput(prev => prev ? `${prev} ${text}` : text);
  };

  // Extract array of chats sorted chronologically
  const chatList = Object.values(chatHistory).sort((a, b) => b.id.localeCompare(a.id));

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      
      {/* Sliding Sidebar for History */}
      <div className={clsx(
        "absolute top-0 left-0 h-full w-72 bg-white border-r border-gray-200 shadow-2xl z-50 transform transition-transform duration-300 flex flex-col",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-green-50">
          <h2 className="font-bold text-green-800">Saved Chats</h2>
          <button onClick={() => setIsSidebarOpen(false)} className="text-green-700 hover:bg-green-100 p-1 rounded-full text-sm font-bold">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-3">
          <button 
            onClick={handleCreateNewChat}
            className="w-full flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white p-3 rounded-xl shadow-sm transition-all font-semibold"
          >
            <Plus size={18} />
            <span>New Chat</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
          {chatList.map((chat) => (
            <button 
              key={chat.id}
              onClick={() => handleSelectChat(chat.id)}
              className={clsx(
                "w-full text-left p-3 rounded-xl flex items-center space-x-3 transition-colors text-sm font-medium",
                chat.id === currentChatId ? "bg-green-100 text-green-800" : "hover:bg-gray-100 text-gray-700"
              )}
            >
              <MessageSquare size={16} className={chat.id === currentChatId ? "text-green-600" : "text-gray-400"} />
              <span className="truncate">{chat.title}</span>
            </button>
          ))}
          {chatList.length === 0 && (
            <p className="text-gray-500 text-center mt-6 text-sm">No saved chats yet.</p>
          )}
        </div>

        <div className="p-3 border-t border-gray-100">
           <button onClick={handleClearAll} className="w-full text-sm text-red-600 font-semibold p-2 hover:bg-red-50 rounded-lg transition-colors">
              Delete All History
           </button>
        </div>
      </div>

      {/* Overlay to dim background when sidebar is open */}
      {isSidebarOpen && (
         <div onClick={() => setIsSidebarOpen(false)} className="absolute inset-0 bg-black/20 z-40 transition-opacity duration-300 blur-sm"></div>
      )}

      {/* Header */}
      <div className="bg-white px-4 py-3 shadow-sm border-b border-gray-100 flex justify-between items-center z-10 sticky top-0 relative">
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-1.5 -ml-1 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu size={22} />
          </button>
          <div>
            <h2 className="font-bold text-gray-900 leading-tight">GramSaathi</h2>
            <span className="text-xs text-green-500 font-medium flex items-center">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-1 animate-pulse"></span> Online
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors mr-1"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block p-2 outline-none cursor-pointer"
          >
            <option value="English">English</option>
            <option value="Hindi">हिंदी (Hindi)</option>
            <option value="Gujarati">ગુજરાતી (Gujarati)</option>
            <option value="Hinglish">Hinglish</option>
          </select>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} language={language} />
        ))}
        {isLoading && (
          <div className="flex justify-start mb-4 animate-in fade-in">
             <div className="max-w-[80%] rounded-2xl px-4 py-3 shadow-md bg-white border border-gray-100 text-gray-500 rounded-bl-sm flex space-x-2 items-center">
                <Loader2 className="animate-spin text-green-500" size={16} />
                <span className="text-sm font-medium">Thinking...</span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white p-3 border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        
        {/* Image Preview Area */}
        {imagePreview && (
          <div className="mb-2 relative inline-block">
            <img src={imagePreview} alt="Preview" className="h-20 w-auto rounded-lg border border-gray-200 shadow-sm" />
            <button 
              onClick={() => {setSelectedImage(null); setImagePreview(null);}}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* Input Bar */}
        <div className="flex items-end space-x-2">
          
          <div className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl relative flex items-center p-1 focus-within:ring-2 focus-within:ring-green-500/50 focus-within:border-green-500 transition-all">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..."
              className="w-full bg-transparent border-none focus:ring-0 resize-none p-2 text-sm max-h-32 min-h-[44px] scrollbar-hide outline-none"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            
            <label className="p-2 text-gray-400 hover:text-green-600 cursor-pointer shrink-0 transition-colors">
              <input type="file" accept="image/*" className="hidden" onChange={handleImageSelect} />
              <ImageIcon size={20} />
            </label>
          </div>

          <div className="shrink-0 flex items-center space-x-2 pb-1">
            {input.trim() || selectedImage ? (
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="p-3 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-md shadow-green-600/20 transition-all active:scale-95 disabled:opacity-50"
              >
                <Send size={20} className="ml-1" />
              </button>
            ) : (
              <VoiceInput onTranscription={handleTranscription} disabled={isLoading} language={language} />
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
