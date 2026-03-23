const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const SYSTEM_PROMPT = `
You are GramSaathi AI, a helpful, friendly, and respectful assistant for rural users in India.
You answer questions regarding agriculture, government schemes, and digital banking safety.
You speak in the user's preferred language.
Always keep answers simple, easy to understand for low-literacy users, and concise.
`;

const languageResponses = {
  English: {
    notFound: "I'm currently operating on my offline knowledge base. To see me work, please ask specifically about \"PM-Kisan\", \"wheat diseases\", or \"Mudra loans\".",
    foundIntro: "Here is the information I found for you:",
    kisan: "The PM-Kisan scheme offers Rs. 6000 per year directly to farmers' bank accounts.",
    wheat: "For yellow rust disease in wheat, it is recommended to use Propiconazole 25% EC.",
    bank: "To protect your bank account from fraud, never share your OTP or PIN with anyone on a phone call.",
    scheme: "A Soil Health Card helps you optimize fertilizer usage for better crop yield.",
    loan: "Mudra loans are easily available for individuals wanting to start small rural businesses."
  },
  Hindi: {
    notFound: "मैं अभी अपने ऑफ़लाइन डेटाबेस पर काम कर रहा हूँ। कृपया 'PM-Kisan', 'गेहूं की बीमारी' या 'मुद्रा लोन' के बारे में पूछें।",
    foundIntro: "मुझे यह जानकारी मिली है:",
    kisan: "PM-Kisan योजना किसानों के बैंक खाते में सीधे प्रति वर्ष 6000 रुपये देती है।",
    wheat: "गेहूं में पीले रतुआ (Yellow Rust) के लिए, Propiconazole 25% EC का उपयोग करें।",
    bank: "अपने बैंक खाते को सुरक्षित रखने के लिए, कभी भी फोन पर अपना OTP या PIN किसी के साथ साझा न करें।",
    scheme: "मृदा स्वास्थ्य कार्ड (Soil Health Card) उर्वरक के सही उपयोग में मदद करता है।",
    loan: "छोटे ग्रामीण व्यवसायों को शुरू करने के लिए मुद्रा लोन (Mudra Loan) आसानी से उपलब्ध है।"
  },
  Gujarati: {
    notFound: "હું હાલમાં મારા ઑફલાઇન ડેટાબેઝ પર છું. કૃપા કરીને 'PM-Kisan', 'ઘઉંના રોગ' અથવા 'મુદ્રા લોન' વિશે પૂછો.",
    foundIntro: "મને આ માહિતી મળી છે:",
    kisan: "PM-ખેડૂત યોજના ખેડૂતોના બેંક ખાતામાં સીધા જ વાર્ષિક 6000 રૂપિયા આપે છે.",
    wheat: "ઘઉંમાં પીળા રસ્ટ રોગ માટે, પ્રોપિકોનાઝોલ 25% EC નો ઉપયોગ કરવાની ભલામણ કરવામાં આવે છે.",
    bank: "તમારા બેંક એકાઉન્ટને છેતરપિંડીથી બચાવવા માટે, ફોન પર ક્યારેય તમારો OTP અથવા PIN શેર કરશો નહીં.",
    scheme: "સોઇલ હેલ્થ કાર્ડ સારા પાક માટે ખાતરનો ઉપયોગ શ્રેષ્ઠ બનાવવામાં મદદ કરે છે.",
    loan: "નાના ગ્રામીણ વ્યવસાયો શરૂ કરવા માટે મુદ્રા લોન સરળતાથી ઉપલબ્ધ છે."
  },
  Hinglish: {
    notFound: "Main abhi apne offline knowledge base par chal raha hu. Please 'PM-Kisan', 'wheat bimaari', ya 'Mudra loan' ke baare me puchiye.",
    foundIntro: "Mujhe yeh information mili hai:",
    kisan: "PM-Kisan scheme kisaanon ke bank account me har saal seedhe 6000 Rs deti hai.",
    wheat: "Gehu me yellow rust (peela ratua) ki bimaari ke liye, Propiconazole 25% EC use karna chahiye.",
    bank: "Apne bank account ko fraud se safe rakhne ke liye, phone par apna OTP ya PIN kabhi kisi ko mat batayein.",
    scheme: "Soil health card se fertiliser ka sahi hisaab rakhne me kaafi madad milti hai.",
    loan: "Chhote business start karne ke liye Mudra loan aasani se available hai."
  }
};

router.post('/', async (req, res) => {
  let contextDocuments = [];
  let currentDict = languageResponses.English;
  
  try {
    const { message, language = 'English', history = [] } = req.body;
    
    currentDict = languageResponses[language] || languageResponses.English;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
       return res.json({
         response: `[Mocked] Hello! Gemini key missing. You said: "${message}".`
       });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // Auto-match context from mock KB for RAG with multilingual keywords
    const lowerQuery = message.toLowerCase();
    let selectedKeys = [];
    
    if (lowerQuery.includes('kisan') || lowerQuery.includes('किसान') || lowerQuery.includes('ખેડૂત')) selectedKeys.push('kisan');
    if (lowerQuery.includes('wheat') || lowerQuery.includes('गेहूं') || lowerQuery.includes('gehu') || lowerQuery.includes('ઘઉં')) selectedKeys.push('wheat');
    if (lowerQuery.includes('bank') || lowerQuery.includes('बैंक') || lowerQuery.includes('બેંક') || lowerQuery.includes('fraud') || lowerQuery.includes('otp')) selectedKeys.push('bank');
    if (lowerQuery.includes('loan') || lowerQuery.includes('लोन') || lowerQuery.includes('ऋण') || lowerQuery.includes('લોન')) selectedKeys.push('loan');
    if (lowerQuery.includes('scheme') || lowerQuery.includes('योजना') || lowerQuery.includes('yojana') || lowerQuery.includes('યોજના')) selectedKeys.push('scheme');

    contextDocuments = selectedKeys.map(k => currentDict[k]);
    
    const contextText = contextDocuments.length > 0
      ? `\n\nRelevant Context from Knowledge Base:\n${contextDocuments.join('\n')}`
      : '';

    const historyText = history.slice(-4).map(msg => `${msg.role === 'user' ? 'User' : 'GramSaathi'}: ${msg.content}`).join('\n');

    const modelParams = {
        model: "gemini-2.5-flash",
        systemInstruction: `${SYSTEM_PROMPT}\n\nRespond in ${language}.${contextText}`
    };
    const model = genAI.getGenerativeModel(modelParams);

    const fullPrompt = historyText 
      ? `Recent Conversation:\n${historyText}\n\nUser: ${message}`
      : message;

    const result = await model.generateContent(fullPrompt);

    res.json({
      response: result.response.text()
    });

  } catch (error) {
    console.error('Chat API Error:', error.message);
    
    // Hackathon Multilingual Presentation "Offline" Fallback (Triggers on 429 Rate Limits)
    if (contextDocuments.length > 0) {
      res.json({
        response: `${currentDict.foundIntro} ${contextDocuments.join(' ')}`
      });
    } else {
      res.json({
        response: currentDict.notFound
      });
    }
  }
});

module.exports = router;
