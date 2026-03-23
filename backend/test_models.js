require('dotenv').config();
const axios = require('axios');

async function checkModels() {
  try {
    const res = await axios.get(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
    console.log("SUCCESS. Available models:");
    res.data.models.forEach(m => console.log(m.name));
  } catch (err) {
    if (err.response) {
      console.log("ERROR STATUS:", err.response.status);
      console.log("ERROR DATA:", JSON.stringify(err.response.data, null, 2));
    } else {
      console.log("ERROR:", err.message);
    }
  }
}

checkModels();
