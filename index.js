
const express = require("express");
const OpenAI = require("openai");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Please send a message."
      });
    }

    const response = await ai.responses.create({
      model: process.env.OPENAI_MODEL,
      instructions: "You are ELVIS AI, a friendly and helpful AI assistant. Explain things clearly and teach coding step by step.",
      input: messages
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "ELVIS AI could not connect. Please try again."
    });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("ELVIS AI is running!");
});
