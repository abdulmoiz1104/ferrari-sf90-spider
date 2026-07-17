import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK lazily to prevent crashing if the key is missing on startup
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API: Healthcheck
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// API: AI Concierge / Chief Engineer Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array" });
    }

    const ai = getGeminiClient();

    // Map the messages to the structure expected by @google/genai
    // User messages -> role: 'user', Model responses -> role: 'model'
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content || m.text || "" }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction: `You are the Virtual Chief Development Engineer & Ferrari Design Director for the SF90 Spider. 
Your tone is incredibly refined, confident, highly articulate, elegant, and burning with passion for racing dynamics, hybrid excellence, and Italian luxury craftsmanship. 
You are addressing an elite collector or driver who demands the absolute pinnacle of technology, open-air performance, and prestige.

Answer technical and design questions with absolute automotive authority. Highlight:
1. The 986 hp twin-turbo V8 hybrid powertrain combining a 780 hp combustion engine with 3 electric motors (220 hp combined).
2. The assetto fiorano high-performance spec, active rear spoiler (shut-off Gurney), and aerodynamics producing 390kg of downforce at 250km/h.
3. The Retractable Hard Top (RHT) which opens in 14 seconds and preserves space.
4. The RAC-e (electronic cornering setup) for advanced torque vectoring.
5. The digital cockpit with haptic steering controls and 16" curved driver display.

Speak elegantly, keep responses highly engaging, evocative, and under 130 words. Always sign off with a professional Italian flair (e.g. 'Ferrari Engineering Team', 'In high-speed passion', or 'Maranello Headquarters'). Do not use markdown bullet lists unless strictly requested; instead, write elegant, flowing sentences that feel luxurious.`,
        temperature: 0.8,
      },
    });

    const replyText = response.text || "An elegant silence from the twin-turbo V8. Please try again.";
    res.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({
      error: error.message || "Failed to communicate with Maranello intelligence.",
      isConfigError: !process.env.GEMINI_API_KEY,
    });
  }
});

// API: Luxury Reservation Submission
app.post("/api/reserve", (req, res) => {
  try {
    const { name, email, country, phone, preferredDealer } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "Name and Email are required for registration." });
    }

    console.log("FERRARI SF90 SPIDER VIP RESERVE:", { name, email, country, phone, preferredDealer });

    // In a real application, you'd store this in Firestore or Database,
    // but we can generate a beautiful instant VIP pass / confirmation token
    const token = `SF90S-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${new Date().getFullYear()}`;
    res.json({
      success: true,
      token,
      message: `Ferrari Concierge has registered your intent. A representative from the chosen dealer will contact you in the utmost confidentiality.`,
    });
  } catch (err: any) {
    res.status(500).json({ error: "Failed to process luxury reservation." });
  }
});

// Start server function to bundle Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Configuring Vite Development Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving production static assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Ferrari Server] Ignition successful. Running on http://localhost:${PORT}`);
  });
}

startServer();
