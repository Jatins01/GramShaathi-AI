const { Pinecone } = require('@pinecone-database/pinecone');

let pinecone;
let index;

try {
  if (process.env.PINECONE_API_KEY) {
    pinecone = new Pinecone({
      apiKey: process.env.PINECONE_API_KEY,
    });
    index = pinecone.Index(process.env.PINECONE_INDEX_NAME || 'gramsaathi');
    console.log('Pinecone configured successfully');
  } else {
    console.warn('Pinecone API key not found. RAG functionality will be mocked.');
  }
} catch (error) {
  console.error('Error initializing Pinecone:', error);
}

// Mock database for when Pinecone isn't configured
const mockKnowledgeBase = [
  "PM-Kisan scheme offers Rs. 6000 per year to farmers.",
  "For yellow rust in wheat, use Propiconazole 25% EC.",
  "To protect your bank account, never share your OTP or PIN with anyone.",
  "Soil health cards help optimize fertilizer usage.",
  "Mudra loan is available for small businesses."
];

const queryKnowledgeBase = async (queryText, embedding) => {
  // If no real pinecone OR embedding failed (quota issue), return mock data
  if (!index || !embedding) {
     const lowerQuery = queryText.toLowerCase();
     return mockKnowledgeBase.filter(fact => 
       lowerQuery.includes('kisan') && fact.includes('Kisan') ||
       lowerQuery.includes('wheat') && fact.includes('wheat') ||
       lowerQuery.includes('bank') && fact.includes('bank') ||
       lowerQuery.includes('loan') && fact.includes('loan') ||
       lowerQuery.includes('scheme') && fact.includes('scheme')
     );
  }

  try {
    const queryResponse = await index.query({
      vector: embedding,
      topK: 3,
      includeMetadata: true,
    });
    return queryResponse.matches.map(match => match.metadata.text);
  } catch (error) {
    console.error('Pinecone query failed:', error);
    return [];
  }
};

module.exports = {
  queryKnowledgeBase
};
