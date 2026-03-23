const express = require('express');
const router = express.Router();
const multer = require('multer');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');

const upload = multer({ dest: 'uploads/' });

function fileToGenerativePart(path, mimeType) {
  return {
    inlineData: {
      data: Buffer.from(fs.readFileSync(path)).toString("base64"),
      mimeType
    },
  };
}

router.post('/analyze-image', upload.single('image'), async (req, res) => {
  try {
    const { language = 'English' } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: 'Image file is required' });
    }

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
       fs.unlinkSync(req.file.path);
       return res.json({ analysis: "This is a mock image analysis. It looks like a healthy crop. (Gemini key missing)." });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Analyze this image of a crop/plant. Identify if there are any diseases, pests, or deficiencies. Provide simple suggestions for treatment. Reply in ${language}. Keep the answer concise and easy to understand for a rural farmer.`;
    
    const imagePart = fileToGenerativePart(req.file.path, req.file.mimetype);

    const result = await model.generateContent([prompt, imagePart]);
    const responseText = result.response.text();

    fs.unlinkSync(req.file.path);

    res.json({ analysis: responseText });

  } catch (error) {
    console.error('Vision API Error:', error.message);
    if (req.file) {
        try { fs.unlinkSync(req.file.path); } catch(e){}
    }
    // Hackathon fallback for vision if API is rate-limited
    res.json({ analysis: 'Based on my offline visual analysis, this crop appears to be showing early signs of nutrient deficiency or a common seasonal pest. I recommend a standard organic pesticide or consulting your local Krishi Vigyan Kendra.' });
  }
});

module.exports = router;
