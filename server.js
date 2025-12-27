import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/* ===== RAG-LITE CONTEXT (ONLY YOUR DATA) ===== */
const resumeContext = `
Name: Florency Gajera
Education: BCA student
Skills: Python, Java, C, Dart, React, Flutter, HTML, CSS, JavaScript,
AI/ML, NLP, ChatGPT API, MySQL, Unity
Projects:
- Metaverse AI Platform: AI avatars with STT, LLMs, emotion inference & Unity
- AI Food Chatbot: NLP-powered food recommendation chatbot
- IoT Cloud Systems: Smart sensors with dashboards and analytics
Experience:
- Java Intern at SaiKet Systems
- Java Intern at Navodita Infotech
- Front-End Intern at Cognifyz Technologies
Research:
- Co-author, IJARESM (Nov 2023)
Interests:
AI, ML, Metaverse, AR/VR, Cloud, IoT, Healthcare AI
Location: Ahmedabad, Gujarat, India
Contact: florencygajera003@gmail.com
`;

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content:
            "You must answer ONLY using the resume data provided. If the answer is not present, say you don't know."
        },
        { role: "system", content: resumeContext },
        { role: "user", content: userMessage }
      ],
      temperature: 0.3
    });

    res.json({
      reply: completion.choices[0].message.content
    });
  } catch (err) {
    res.status(500).json({ reply: "AI server error." });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 AI server running at http://localhost:${process.env.PORT}`);
});
