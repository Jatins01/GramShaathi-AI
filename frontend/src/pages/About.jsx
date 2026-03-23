import { Github, Globe, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="p-6 h-full flex flex-col bg-slate-50">
      <div className="pt-4 pb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">About GramSaathi</h2>
        <p className="text-gray-600">Empowering rural communities with the power of Artificial Intelligence.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6 flex-1">
        <div className="space-y-6">
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">1</span>
              <span>Our Mission</span>
            </h3>
            <p className="text-gray-600 mt-2 text-sm leading-relaxed pl-10">
              GramSaathi translates to "Village Companion." We aim to bridge the digital divide by providing an intuitive, voice-first AI assistant capable of speaking the local language.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <span className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center">2</span>
              <span>How It Works</span>
            </h3>
            <p className="text-gray-600 mt-2 text-sm leading-relaxed pl-10">
              Backed by robust Retrieval-Augmented Generation (RAG) datasets, we provide context-aware responses instantly using the latest LLMs.
            </p>
          </div>
          
        </div>

        <div className="mt-10 pt-6 border-t border-gray-100">
           <div className="flex items-center space-x-3 text-sm text-gray-500 font-medium justify-center">
             <span>Made with</span>
             <Heart size={16} className="text-red-500 fill-red-500" />
             <span>for Bharat</span>
           </div>
        </div>
      </div>
    </div>
  );
}
