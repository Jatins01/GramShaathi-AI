import { Link } from 'react-router-dom';
import { Leaf, ShieldCheck, Landmark, Mic, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-full flex flex-col p-6 items-center justify-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="mb-8 relative shrink-0">
        <div className="absolute inset-0 bg-green-200/50 rounded-full blur-xl animate-pulse"></div>
        <div className="h-24 w-24 bg-gradient-to-tr from-green-500 to-emerald-400 rounded-3xl shadow-xl flex items-center justify-center relative transform rotate-3">
          <Leaf className="text-white h-12 w-12" />
        </div>
      </div>

      <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">GramSaathi AI</h1>
      <p className="text-gray-500 text-lg mb-8 font-medium">Your multilingual digital companion for rural empowerment.</p>

      <div className="w-full space-y-3 mb-10 text-left">
        <div className="p-4 bg-green-50 rounded-2xl border border-green-100 flex items-start space-x-4">
          <div className="p-2 bg-green-100 rounded-lg text-green-700"><Leaf size={24} /></div>
          <div>
            <h3 className="font-semibold text-gray-900 text-base">Farming Advice</h3>
            <p className="text-sm text-gray-600">Crop diseases, yields, and weather tips.</p>
          </div>
        </div>

        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-start space-x-4">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-700"><Landmark size={24} /></div>
          <div>
            <h3 className="font-semibold text-gray-900 text-base">Govt Schemes</h3>
            <p className="text-sm text-gray-600">Find the right subsidies and benefits for you.</p>
          </div>
        </div>

        <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 flex items-start space-x-4">
          <div className="p-2 bg-purple-100 rounded-lg text-purple-700"><ShieldCheck size={24} /></div>
          <div>
            <h3 className="font-semibold text-gray-900 text-base">Digital Safety</h3>
            <p className="text-sm text-gray-600">Learn to do secure banking and avoid scams.</p>
          </div>
        </div>
      </div>

      <Link 
        to="/chat" 
        className="w-full py-4 bg-green-600 hover:bg-green-700 text-white rounded-2xl shadow-lg shadow-green-600/30 flex items-center justify-center space-x-2 text-lg font-semibold transition-all active:scale-95"
      >
        <span>Start Talking Now</span>
        <Mic size={20} />
      </Link>
      
    </div>
  );
}
