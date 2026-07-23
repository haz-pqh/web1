import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini client lazily
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
        aiClient = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            },
          },
        });
      }
    }
    return aiClient;
  }

  // API Route: Academic Advisor & Admissions Counselor AI
  app.post('/api/advisor', async (req, res) => {
    try {
      const { message, contextHistory = [] } = req.body;

      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const client = getGeminiClient();

      if (!client) {
        // High quality fallback responses if API key is not present or default placeholder
        const messageLower = message.toLowerCase();
        let fallbackResponse = "Welcome to Apex Horizon University Admissions! I'm your AI Academic Advisor. How can I help you explore our degree programs, admission requirements, or campus life?";

        if (messageLower.includes('computer science') || messageLower.includes('cs') || messageLower.includes('programming') || messageLower.includes('ai')) {
          fallbackResponse = "Our B.S. in Computer Science & Artificial Intelligence at Apex Horizon University is ranked #4 nationally! Prerequisites include strong mathematics (Calculus I/II), minimum GPA 3.6, and passion for innovation. Highlights include hands-on access to our 256-Qubit Quantum Computing Lab and guaranteed 3rd-year Industry Co-op placements at top tech firms.";
        } else if (messageLower.includes('gpa') || messageLower.includes('sat') || messageLower.includes('requirement') || messageLower.includes('admission')) {
          fallbackResponse = "For Undergraduate Admissions: The middle 50% GPA for admitted students is 3.65–3.95. SAT scores (optional) typically range 1380–1520. We evaluate holistically considering leadership, personal essay, extracurriculars, and recommendation letters. Priority deadline for Early Action is November 1st, and Regular Decision is January 15th.";
        } else if (messageLower.includes('tuition') || messageLower.includes('scholarship') || messageLower.includes('financial aid') || messageLower.includes('cost')) {
          fallbackResponse = "Annual in-state tuition for undergraduate studies is $18,500, while out-of-state/international tuition is $38,200. Over 82% of AHU students receive financial aid or merit-based scholarships! We offer Dean's Merit Awards up to $22,000/yr for students with GPAs above 3.8.";
        } else if (messageLower.includes('housing') || messageLower.includes('dorm') || messageLower.includes('campus life')) {
          fallbackResponse = "AHU guarantees 2-year on-campus residential housing across 8 modern residence halls equipped with fiber Wi-Fi, dining halls, study lounges, and fitness centers. 92% of freshmen choose to live in our vibrant Campus Quad!";
        } else if (messageLower.includes('tour') || messageLower.includes('visit')) {
          fallbackResponse = "You can take an interactive 3D virtual tour right here on our website! We also host daily in-person campus walking tours departing from Founders Hall at 10:00 AM and 2:00 PM Monday through Saturday.";
        }

        return res.json({ response: fallbackResponse, source: 'knowledge-base' });
      }

      const systemInstruction = `You are "AURA", the official AI Academic Counselor & Admissions Advisor for Apex Horizon University (AHU), a top-tier world-class research university known for innovation in AI, BioTech, Quantum Computing, Business, Engineering, and Liberal Arts.
      
Key Info about Apex Horizon University (AHU):
- Motto: "Architects of Tomorrow"
- Location: Apex Horizon Campus, Innovation Bay
- Total Students: 24,500 (Undergraduate: 16,000, Graduate: 8,500)
- Student-Faculty Ratio: 14:1
- Acceptance Rate: 16%
- Tuition: In-State $18,500/yr | Out-of-State / International $38,200/yr
- Top Colleges: College of Computing & AI, College of Engineering & Robotics, School of Business & Global Leadership, Institute of BioMedical Sciences, College of Arts & Humanities, School of Law & Public Policy.
- Admissions Deadlines: Early Action (Nov 1), Regular Decision (Jan 15), Transfer (Mar 1).
- Financial Aid: 82% of students receive aid. Merit scholarships range from $5,000 to full tuition.

Tone: Professional, warm, highly encouraging, knowledgeable, concise, and structured. Use bullet points when appropriate to present requirements, key facts, or next steps clearly.`;

      // Build chat context
      const formattedPrompt = `${systemInstruction}\n\nUser Question: ${message}`;

      const response = await client.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: formattedPrompt,
      });

      const replyText = response.text || 'Thank you for reaching out to Apex Horizon University. How else can I assist your educational journey?';

      return res.json({ response: replyText, source: 'gemini' });
    } catch (error: any) {
      console.error('Error in /api/advisor:', error);
      return res.json({
        response: "Apex Horizon University Admissions Advisor is currently processing high inquiry volume. In the meantime, feel free to browse our Program Finder or Tuition Calculator above!",
        error: error.message,
      });
    }
  });

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', university: 'Apex Horizon University' });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Apex Horizon University Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
