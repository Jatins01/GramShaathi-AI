const axios = require('axios');

async function testPollinations() {
  try {
    const res = await axios.post('https://text.pollinations.ai/', {
      messages: [
        { role: 'system', content: 'You are GramSaathi AI, a helpful farming assistant.' },
        { role: 'user', content: 'What should I do for yellow rust in wheat?' }
      ],
      model: 'mistral'
    });
    console.log("POLLINATIONS RESPONSE:", res.data);
  } catch (err) {
    console.log("POLLINATIONS ERROR:", err.message);
  }
}

testPollinations();
