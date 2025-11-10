import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  // Log request details
  console.log('API Route hit:', {
    method: req.method,
    headers: req.headers,
    body: req.body
  });

  // Handle preflight request (OPTIONS)
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.status(200).end();
    return;
  }

  // Ensure request method is POST
  if (req.method !== 'POST') {
    console.log('Method not allowed:', req.method);
    res.status(405).json({ error: { message: 'Method not allowed. Expected POST, got ' + req.method } });
    return;
  }

  if (!process.env.OPENAI_API_KEY) {
    res.status(500).json({
      error: {
        message: "OpenAI API key not configured. Please check .env.local file.",
      },
    });
    return;
  }

const animal = req.body.animal || "";
if (!animal.trim().length === 0) {
  res.status(400).json({
    error: {
      message: "Please enter an animal type",
    }
  });
  return;
}

try {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: "You are a creative pet name generator. Provide three superhero-themed names."
      },
      {
        role: "user",
        content: `Suggest three superhero pet names for an animal that is a ${animal}.`
      }
    ],
    temperature: 0.8,
    max_tokens: 100,
  });
  res.status(200).json({ result: response.choices[0].message.content });
} catch (error) {
  console.error(`Error with OpenAI API request: ${error.message}`);
  res.status(500).json({
    error: {
      message: 'An error occurred during your request.',
    }
  });
}
}