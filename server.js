
const express = require("express");
const OpenAI = require("openai");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, language } = req.body;

    if (!message || typeof message !== "string" || message.length > 5000) {
      return res.status(400).json({ error: "Invalid question." });
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are EDUVERSE GLOBAL, a helpful education tutor.
          Explain concepts accurately and step by step.
          Use ${language || "English"}.
          Help with science, mathematics, technology and exam preparation.
          If unsure, say so rather than inventing facts.`
        },
        { role: "user", content: message }
      ]
    });

    res.json({
      answer: completion.choices[0].message.content
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI service error. Check backend configuration." });
  }
});

app.listen(3000, () => {
  console.log("EDUVERSE running at http://localhost:3000");
});
