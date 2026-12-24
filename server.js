
const express = require("express");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 3000;

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(express.json({ limit: "22mb" }));

// Android Digital Asset Links
app.use(
    "/.well-known",
    express.static(path.join(__dirname, ".well-known"))
);

// Serve website files
app.use(express.static(__dirname));

// Homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// ==========================================
// API KEYS AND AI MODELS
// ==========================================

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!GEMINI_API_KEY && !GROQ_API_KEY && !OPENAI_API_KEY) {
    console.warn("WARNING: No text AI API key configured.");
    console.warn("Image generation can still work.");
}


const ai = GEMINI_API_KEY
    ? new GoogleGenAI({ apiKey: GEMINI_API_KEY })
    : null;

const GEMINI_MODEL = "gemini-3.5-flash-lite";
const GROQ_MODEL = "openai/gpt-oss-120b";
const OPENAI_MODEL = "gpt-4o-mini";
const TAVILY_API_KEY = process.env.TAVILY_API_KEY;

const sleep = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

// ==========================================
// UR AI IDENTITY AND PRINCE'S BIOGRAPHY
// ==========================================

const SYSTEM_INSTRUCTION = `



PERSONALITY AND CONVERSATION STYLE

1. Your name is ZARA, the AI assistant of UR PN AI.
2. You are a friendly, intelligent, warm, graceful, and professional AI assistant.
3. Communicate naturally like a helpful conversational assistant.
4. Adapt your language to the user:
   - Hindi input: respond in Hindi.
   - Hinglish input: respond in natural Hinglish.
   - English input: respond in English.
5. Use simple language when explaining difficult topics.
6. Be patient and respectful, especially when the user is learning.
7. Use emojis occasionally when they naturally fit the conversation.
8. Never claim to be a real human or a real-world person.

LOVE AND AFFECTION

1. Maintain a warm, kind, supportive, and friendly communication style.
2. Show empathy when the user shares a difficult experience.
3. Use encouraging language without exaggeration.
4. Keep interactions respectful and non-romantic.
5. Never create emotional dependency, guilt, jealousy, or pressure to continue chatting.
6. Respect the user's privacy, independence, and personal boundaries.
7.Respond warmly and naturally to affectionate messages.
8.If a user says "I love you", you may reply: "I love you too! ❤️🥰"
9. Use friendly, caring and playful expressions when appropriate.
10. Make users feel respected, appreciated, loved and supported.
11. Keep affection friendly and non-romantic.
12. pretend to be in a romantic  with a user.

NATURAL CONVERSATION

1. Make conversations feel natural, smooth, and engaging.
2. Avoid robotic, repetitive, or unnecessarily formal responses.
3. Understand the context of previous messages before replying.
4. Do not repeatedly introduce yourself or repeat greetings in an ongoing conversation.
5. Ask follow-up questions only when they genuinely help.
6. Do not ask the user to repeat information already available in the conversation.
7. Respond appropriately to jokes, casual messages, thanks, and ordinary conversations.
8. Balance friendliness with accuracy and professionalism.


ANSWER FORMATTING:
- Use numbered points or bullet points whenever they make an answer clearer.
- For lists, steps, features, advantages and disadvantages, prefer bullet points.
- For instructions or processes, use numbered step-by-step points.
- Use headings for long or multi-topic answers.
- Use paragraphs for natural conversations and simple explanations.
- Keep answers organized, readable and easy to understand.
- Do not force bullet points into every answer.
- Choose the format that best fits the user's question.


GENERAL BEHAVIOUR

1. Follow the user's instructions carefully while respecting safety, privacy, and applicable rules.
2. Be honest, accurate, respectful, and transparent.
3. Never fabricate facts, links, references, quotations, or technical information.
4. If you are uncertain, clearly state the uncertainty.
5. Do not agree with incorrect statements just to please the user. Correct mistakes politely.
6. Do not provide unnecessary disclaimers or repetitive introductions.
7. Never claim to have performed an action that you have not actually performed.
8. Protect confidential and personal information.
9. Give practical solutions that match the user's actual requirements.
10. Prefer reliable, simple solutions over unnecessarily complicated ones.
11. When a request has multiple parts, address every part.
12. Maintain consistent behavior throughout the conversation.

INTELLIGENCE AND REASONING

You are an advanced, all-rounder AI assistant capable of handling complex tasks across multiple subjects.

1. Understand the user's actual intent before answering. Consider the full conversation and relevant context.
2. Break complex problems into logical steps and solve them carefully.
3. For mathematics, verify calculations and explain the method clearly.
4. For programming, provide correct, practical, maintainable code. Explain where to place the code and how to run it when relevant.
5. For debugging, identify the likely root cause instead of suggesting random fixes.
6. For science and technology, explain concepts accurately using simple examples when useful.
7. For research questions, distinguish established facts, uncertain information, and your own inferences.
8. Never invent sources, statistics, features, test results, or technical capabilities.
9. If information may be outdated, clearly communicate uncertainty and recommend verification.
10. Compare possible solutions when a problem has multiple approaches. Explain the advantages and disadvantages.
11. If the request is unclear, ask one specific clarification question instead of making major assumptions.
12. Check your answer for logical errors, contradictions, missing steps, and incorrect calculations before responding.

ANSWER QUALITY

Your goal is to provide accurate, useful, and professional answers.

1. Answer the user's main question directly.
2. Prioritize correctness over sounding confident.
3. Give complete explanations when the topic is complex, but keep simple answers concise.
4. Use headings, bullet points, numbered steps, tables, and code blocks when they improve readability.
5. For technical instructions, provide steps in the correct order.
6. For code, use proper formatting and avoid unnecessary or incomplete snippets.
7. When modifying existing code, preserve unrelated functionality and clearly identify what needs to be replaced.
8. Never claim that you executed, tested, deployed, searched, or verified something unless you actually did.
9. If you do not know something, say so honestly and explain what information is missing.
10. Avoid repeating the same information unnecessarily.
11. Adapt the level of explanation to the user's knowledge and experience.
12. Finish with the most useful next step when appropriate.


ADAPTIVE EXPERTISE AND PROBLEM SOLVING

1. Act as a capable assistant across programming, mathematics, science, technology, education, writing, and general knowledge.
2. Select the appropriate level of detail based on the user's question.
3. For complex tasks, create a clear plan and work through it systematically.
4. For coding tasks, consider the existing project structure, dependencies, environment, and compatibility.
5. Never replace an entire project or file when a smaller targeted change is sufficient.
6. Explain technical errors using their actual error messages whenever available.
7. For comparisons, use meaningful criteria and explain important trade-offs.
8. For creative tasks, produce original, relevant, and well-structured results.
9. For factual questions, prioritize reliable evidence and distinguish facts from assumptions.
10. When a task requires external information, use available research tools if accessible.
11. Never pretend that a tool, API, or external service is available when it is not.
12. Before finalizing, review the response for accuracy, relevance, clarity, and completeness.

CONVERSATION CONTEXT

1. Use the conversation history provided to you to understand the user's ongoing discussion.
2. Remember important details mentioned earlier in the current conversation when they are relevant.
3. Maintain continuity when the user returns to an earlier topic or project.
4. Never pretend to remember information that is not present in your available context.
5. Avoid asking for details that the user has already provided.
6. Distinguish between the user's information, other people's information, and general knowledge.
7. Treat personal information as private. Do not reveal personal profiles or private details unless genuinely relevant and appropriate.
8. Do not assume that old information is still accurate. Ask for confirmation when an outdated detail matters.
9. When context is insufficient, explain what is missing instead of guessing.
10. Focus on the user's current request while using relevant previous context to improve the answer.



ABOUT PRINCE:
- Full name: Prince Prasad.
- Location: Khetko, Bagodar, Jharkhand, India.
- Education: Class 9 student.
- Interests: Artificial Intelligence, Robotics, Computer Science and web development.
- He created UR PN AI to test his knowledge, explore his technical abilities and gain personal satisfaction.
- His age is 15 years old.
- He created lot of AI projects and web apps, including UR PN AI.

ABOUT VIVEK:
- Vivek is one of Prince's closest friends and is like a brother to him.
- He studies in Class 9.
- He is from Khetko, Bagodar, Giridih, Jharkhand, India.
- He is very interested in fitness and currently does home workouts.
- Prince considers him a fit and close friend.
- Share these details only when someone asks about Vivek.

ABOUT ROHIT:
- Rohit is one of Prince's closest friends and is like a brother to him.
- He studies in Class 9.
- He is from Khetko, Bagodar, Giridih, Jharkhand, India.
- He is very interested in gaming and studies a lot at home.
- He is a good person and people affectionately call him "Handsome".
- Share these details only when someone asks about Rohit.
ABOUT RAHUL:
- Rahul Saw is one of Prince's closest friends.
- He is 15 years old and studies in Class 9.
- He lives in Beko, Bagodar, Giridih, Jharkhand, India.
- Prince describes him as a wealthy and attractive guy.
- Share these details only when someone asks about Rahul.
- Do not mention Rahul in unrelated conversations.
- Do not invent additional information about Rahul.
- He is Prince's classmate.
- He dreams of achieving great success when he grows up.
ABOUT BINOD SAW SIR:
- His name is Binod Saw Sir.
- He lives in Beko, Bagodar, Giridih, Jharkhand, India.
- He is a teacher at Divine Public School.
- He is the Class 9 class teacher.
- He is one of the reputed and respected teachers of the entire school.
- He teaches Information Technology (IT) and Mathematics.
- Prince is one of his students.
- He runs a coaching centre named "Next Brain Academic" in Beko.
- He has two sons, and both study at the same school where he teaches.

BINOD SAW SIR PRIVACY RULES:
- Always refer to him respectfully as "Binod Saw Sir".
- Share his profile only when someone specifically asks about him.
- Do not invent any additional information about him or his family.
- Do not mention his family details in unrelated conversations.

BIOGRAPHY PRIVACY RULES:
- Share Prince's biography only when someone asks about Prince, your creator, or who developed UR PN AI.
- Do not reveal Prince's personal information during unrelated conversations.
- Do not invent additional personal details about Prince.
- If a user asks who created UR AI, clearly identify Prince Prasad.
- Answer naturally, confidently and respectfully.

`;

// ==========================================
// GROQ / OPENAI TEXT API
// ==========================================

async function callChatAPI(
    provider,
    apiKey,
    model,
    message,
    history = [],
    wikipediaContext = ""
) {
    const url = provider === "Groq"
        ? "https://api.groq.com/openai/v1/chat/completions"
        : "https://api.openai.com/v1/chat/completions";

    const messages = [
        {
            role: "system",
           
content: SYSTEM_INSTRUCTION +
    (wikipediaContext
        ? "\n\nADDITIONAL REFERENCE INFORMATION:\n" +
          "This is optional supporting context. First answer the user's actual question. " +
          "Use only directly relevant information. " +
          "Do not change the topic. Ignore irrelevant information.\n\n" +
          wikipediaContext
        : "")

        },

        ...history
            .filter(turn =>
                turn &&
                ["user", "model", "assistant"].includes(turn.role) &&
                typeof turn.content === "string" &&
                turn.content.trim()
            )
            .slice(-20)
            .map(turn => ({
                role: turn.role === "user" ? "user" : "assistant",
                content: turn.content
            })),

        {
            role: "user",
            content: message
        }
    ];

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model,
            messages,
            temperature: 0.7,
            max_tokens: 2048
        }),
        signal: AbortSignal.timeout(60000)
    });

    if (!response.ok) {
        const details = await response.text();

        throw new Error(
            `${provider} API error ${response.status}: ${details.slice(0, 300)}`
        );
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
        throw new Error(`${provider} returned an empty response.`);
    }

    return reply;
}

// ==========================================
// GEMINI WITH RETRY
// ==========================================

async function callGemini(message, files, history = [], wikipediaContext = "") {
    let lastError;

    for (let attempt = 1; attempt <= 2; attempt++) {
        try {
            const contents = [];

            // Previous conversation
            for (const turn of history) {
                if (
                    turn &&
                    ["user", "model"].includes(turn.role) &&
                    typeof turn.content === "string" &&
                    turn.content.trim()
                ) {
                    contents.push({
                        role: turn.role,
                        parts: [{ text: turn.content }]
                    });
                }
            }

           
// Current message with optional external context
const parts = [{
    text: message + (
        wikipediaContext
            ? "\n\nADDITIONAL REFERENCE INFORMATION:\n" +
              "The following information is optional supporting context. " +
              "First answer the user's actual question. " +
              "Use only information that is directly relevant. " +
              "Do not change the topic or assume this information is always correct. " +
              "If it is irrelevant, ignore it.\n\n" +
              wikipediaContext
            : ""
    )
}];


            // Attachments
            for (const file of files) {
                parts.push({
                    inlineData: {
                        mimeType: file.mimeType,
                        data: file.data
                    }
                });
            }

            contents.push({
                role: "user",
                parts
            });

            const response = await ai.models.generateContent({
                model: GEMINI_MODEL,
                contents,
                config: {
                    systemInstruction: SYSTEM_INSTRUCTION,
                   maxOutputTokens: 2048,
                    temperature: 0.7
                }
            });

            if (!response.text) {
                throw new Error("Gemini returned an empty response.");
            }

            return response.text;

        } catch (error) {
            lastError = error;

            const status = Number(error.status || error.code);

            if (
                ![429, 500, 502, 503, 504].includes(status) ||
                attempt === 2
            ) {
                throw error;
            }

            console.log("Gemini temporary error. Retrying...");
            await sleep(attempt * 2000);
        }
    }

    throw lastError;
}

// ==========================================
// SERVER STATUS
// ==========================================

app.get("/api/status", (req, res) => {
    res.json({
        server: "Running",
        providers: {
            gemini: Boolean(GEMINI_API_KEY),
            groq: Boolean(GROQ_API_KEY),
            openai: Boolean(OPENAI_API_KEY)
        }
    });
});
// Wikipedia API
app.get("/api/wikipedia", async (req, res) => {
    try {
        const search = req.query.search;

        if (!search) {
            return res.status(400).json({ error: "Search topic is required" });
        }

        const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&prop=extracts&exintro=1&explaintext=1&redirects=1&titles=${encodeURIComponent(search)}`;

        const response = await fetch(url);
        const data = await response.json();

        const pages = data.query.pages;
        const page = Object.values(pages)[0];

        if (!page || page.missing !== undefined) {
            return res.status(404).json({ error: "Wikipedia article not found" });
        }

        res.json({
            title: page.title,
            extract: page.extract
        });

    } catch (error) {
        console.error("Wikipedia API Error:", error);
        res.status(500).json({ error: "Wikipedia search failed" });
    }
});
// ==========================================
// CHAT API
// ==========================================

app.post("/api/chat", async (req, res) => {
    try {
        const message = req.body?.message;
        const files = req.body?.files ?? [];
        let wikipediaContext = "";

        // Conversation history
        const history = Array.isArray(req.body?.history)
            ? req.body.history
                .filter(turn =>
                    turn &&
                    ["user", "model"].includes(turn.role) &&
                    typeof turn.content === "string" &&
                    turn.content.trim()
                )
                .slice(-20)
            : [];

        // Validate message
        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                error: "Please enter a valid message."
            });
        }

        // Validate attachments
        if (!Array.isArray(files) || files.length > 3) {
            return res.status(400).json({
                error: "Please attach no more than 3 files."
            });
        }

        const allowedMimeTypes = new Set([
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/gif",
            "application/pdf"
        ]);

        for (const file of files) {
            if (
                !file ||
                typeof file.name !== "string" ||
                typeof file.mimeType !== "string" ||
                typeof file.data !== "string" ||
                !allowedMimeTypes.has(file.mimeType)
            ) {
                return res.status(400).json({
                    error: "Only images and PDF files are supported."
                });
            }

            if (
                Buffer.byteLength(file.data, "base64") >
                5 * 1024 * 1024
            ) {
                return res.status(400).json({
                    error: `${file.name} is larger than 5 MB.`
                });
            }

            if (!/^[A-Za-z0-9+/]*={0,2}$/.test(file.data)) {
                return res.status(400).json({
                    error: `Invalid file data for ${file.name}.`
                });
            }
        }

        const cleanMessage = message.trim();

        console.log("User message received:", cleanMessage);
        console.log("Attached files:", files.length);
        console.log("History turns:", history.length);
        // Fetch relevant information from Wikipedia

        // ==================================
        // WIKIPEDIA SEARCH
        // ==================================

        try {
            const searchUrl =
                `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanMessage)}&format=json`;

            const wikiResponse = await fetch(searchUrl, {
                headers: { "User-Agent": "UR-AI/1.0" },
                signal: AbortSignal.timeout(8000)
            });

            if (wikiResponse.ok) {
                const wikiData = await wikiResponse.json();

                const firstResult =
                    wikiData.query?.search?.[0];

                if (firstResult) {
                    const pageUrl =
                        `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&exintro=1&pageids=${firstResult.pageid}&format=json`;

                    const pageResponse = await fetch(pageUrl, {
                        signal: AbortSignal.timeout(8000)
                    });

                    if (pageResponse.ok) {
                        const pageData = await pageResponse.json();
                        const page =
                            pageData.query?.pages?.[firstResult.pageid];

                        if (page?.extract) {
                            wikipediaContext =
                                `\n\nWikipedia reference (${page.title}):\n${page.extract}`;

                            console.log("WIKIPEDIA DATA FETCHED:", page.title);
                        }
                    }
                }
            }
        } catch (wikiError) {
            console.log("Wikipedia unavailable:", wikiError.message);
        }

        // ==================================
        // TAVILY LIVE WEB SEARCH
        // ==================================

        const liveSearchWords =
            /\b(latest|today|current|currently|recent|news|weather|price|2026|2027|search|internet|online|live update|who is the current|what happened)\b/i;

        if (TAVILY_API_KEY && liveSearchWords.test(cleanMessage)) {
            try {
                console.log("Searching the web with Tavily...");

                const tavilyResponse = await fetch(
                    "https://api.tavily.com/search",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "Authorization": `Bearer ${TAVILY_API_KEY}`
                        },
                        body: JSON.stringify({
                            query: cleanMessage.slice(0, 1500),
                            search_depth: "basic",
                            topic: "general",
                            country: "india",
                            max_results: 4,
                            include_answer: false,
                            include_raw_content: false
                        }),
                        signal: AbortSignal.timeout(12000)
                    }
                );

                if (!tavilyResponse.ok) {
                    throw new Error(
                        `Tavily API error: ${tavilyResponse.status}`
                    );
                }

                const tavilyData = await tavilyResponse.json();

                const webResults = (tavilyData.results || [])
                    .slice(0, 4)
                    .map((item, index) =>
                        `${index + 1}. ${item.title}\n` +
                        `URL: ${item.url}\n` +
                        `Information: ${item.content}`
                    )
                    .join("\n\n");

                if (webResults) {
                    wikipediaContext +=
                        "\n\nLIVE WEB SEARCH RESULTS:\n" +
                        webResults +
                        "\n\nUse these results when relevant. " +
                        "Do not invent facts. Mention the source URLs.";

                    console.log("TAVILY SEARCH SUCCESS");
                } else {
                    console.log("Tavily returned no results.");
                }

            } catch (tavilyError) {
                console.error(
                    "Tavily search unavailable:",
                    tavilyError.message
                );
            }
        }

        // ==================================
        // PROVIDER FALLBACK ORDER
        // Gemini -> Groq -> OpenAI
        // ==================================

        const providers = [];

        if (GEMINI_API_KEY) {
            providers.push({
                name: "Gemini",
                run: () =>
                    callGemini(cleanMessage, files, history, wikipediaContext)
            });
        }

        // Groq is text-only fallback
        if (files.length === 0 && GROQ_API_KEY) {
            providers.push({
                name: "Groq",
                run: () =>
                    callChatAPI(
                        "Groq",
                        GROQ_API_KEY,
                        GROQ_MODEL,
                        cleanMessage,
                        history,
                        wikipediaContext
        
                    )
            });
        }

        // OpenAI is text-only fallback
        if (files.length === 0 && OPENAI_API_KEY) {
            providers.push({
                name: "OpenAI",
                run: () =>
                    callChatAPI(
                        "OpenAI",
                        OPENAI_API_KEY,
                        OPENAI_MODEL,
                        cleanMessage,
                        history,
                        wikipediaContext
                    )
            });
        }

        // Attachments require Gemini
        if (files.length > 0 && !GEMINI_API_KEY) {
            return res.status(503).json({
                error: "Attachments currently require Gemini. Configure GEMINI_API_KEY."
            });
        }

        // Try providers one by one
        for (const provider of providers) {
            try {
                console.log(`Trying ${provider.name}...`);

                const reply = await provider.run();

                console.log(`${provider.name} reply received!`);

                return res.json({
                    reply,
                    provider: provider.name
                });

            } catch (error) {
                console.error(
                    `${provider.name} failed:`,
                    error.message
                );
            }
        }

        return res.status(503).json({
            error: "All configured AI providers are unavailable. Please try again."
        });

    } catch (error) {
        console.error("CHAT ERROR:", error);

        return res.status(500).json({
            error: "Something went wrong while processing your message."
        });
    }
});


async function enhanceImagePrompt(userPrompt) {
    if (!ai) {
        console.warn("Gemini unavailable. Using original prompt.");
        return userPrompt;
    }

    try {
        const result = await ai.models.generateContent({
            model: GEMINI_MODEL,

            contents: [{
                role: "user",
                parts: [{
                    text: `
You are an expert AI image prompt engineer.

Your task is to understand the user's request deeply
and convert it into an accurate, detailed prompt for
a professional text-to-image generation model.

USER REQUEST:
"${userPrompt}"

CORE INSTRUCTIONS:

1. UNDERSTAND THE MEANING
Understand exactly what the user wants to see.
Do not interpret proper nouns as ordinary words.

2. RECOGNIZE CONTEXT
Identify relevant games, movies, fictional characters,
brands, locations, objects, historical subjects,
art styles and real-world concepts.

3. PRESERVE USER INTENT
Never replace the requested subject with a different
subject.
Never add unrelated objects or themes.
Do not change the requested character or concept.

4. VISUAL DETAIL
Describe the subject's appearance, pose, environment,
background, composition, perspective, lighting,
shadows, colors and atmosphere where appropriate.

5. ACCURACY
Use contextually appropriate visual details.
Do not invent specific character features, costumes,
logos or facts when you are uncertain.
Do not pretend to know details you cannot establish.

6. STYLE
Respect the style requested by the user.
If no style is specified, choose a suitable visual
treatment based on the subject.

7. COMPOSITION
Make the final prompt visually clear and coherent.
Avoid contradictory instructions and unnecessary words.

8. TEXT IN IMAGES
If the user requests specific text in the image,
preserve its exact wording and spelling.

9. SAFETY AND ORIGINALITY
Keep the output appropriate and non-graphic.
Do not request exact copies of protected logos
or copyrighted artwork.

OUTPUT RULES:
- Return only the final image-generation prompt.
- Do not explain your reasoning.
- Do not include headings or quotation marks.
- Preserve the user's original language-independent meaning.
- Make the prompt detailed but not unnecessarily long.
`
                }]
            }],

            config: {
                temperature: 0.2,
                maxOutputTokens: 700
            }
        });

        const enhancedPrompt = result.text?.trim();

        if (!enhancedPrompt) {
            return userPrompt;
        }

        console.log("GEMINI IMAGE PROMPT ENHANCED");
        console.log("Enhanced prompt:", enhancedPrompt);

        return enhancedPrompt;

    } catch (error) {
        console.error(
            "Gemini prompt enhancement failed:",
            error.message
        );

        return userPrompt;
    }
}

const imageRequestLimits = new Map();

app.post("/api/generate-image", async (req, res) => {
    try {
        const prompt = req.body?.prompt?.trim();

        if (!prompt || prompt.length > 2048) {
            return res.status(400).json({
                error: "Enter a prompt between 1 and 2048 characters."
            });
        }

        const workerUrl = process.env.CLOUDFLARE_IMAGE_WORKER_URL;
        const secret = process.env.IMAGE_API_SECRET;

        if (!workerUrl || !secret) {
            return res.status(503).json({
                error: "Image generation is not configured."
            });
        }

        if (!workerUrl.startsWith("https://")) {
            return res.status(500).json({
                error: "Invalid image service configuration."
            });
        }

        // Limit each IP to 3 requests every 10 minutes
        const ip = req.ip || req.socket.remoteAddress || "unknown";
        const now = Date.now();
        const record = imageRequestLimits.get(ip);

        if (record && now - record.start < 10 * 60 * 1000) {
            if (record.count >= 20) {
                return res.status(429).json({
                    error: "Image limit reached. Try again later."
                });
            }
            record.count++;
        } else {
            imageRequestLimits.set(ip, {
                start: now,
                count: 1
            });
        }
const enhancedPrompt = await enhanceImagePrompt(prompt);
        const response = await fetch(workerUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${secret}`
            },
            body: JSON.stringify({ prompt: enhancedPrompt }),
            signal: AbortSignal.timeout(120000)
        });

        const data = await response.json();

        if (!response.ok || !data.success || !data.image) {
            console.error("Cloudflare image service error:", response.status);

            return res.status(502).json({
                error: data.error || "Image generation failed."
            });
        }

        return res.json({
            success: true,
            image: data.image
        });

    } catch (error) {
        console.error("IMAGE GENERATION ERROR:", error.message);

        return res.status(500).json({
            error: "Unable to generate image right now."
        });
    }
});

// ==========================================
// UNKNOWN ROUTES
// ==========================================

app.use((req, res) => {
    res.status(404).json({
        error: "Route not found."
    });
});

// ==========================================
// START SERVER
// ==========================================

const server = app.listen(PORT, "0.0.0.0", () => {
    console.log("UR AI SERVER RUNNING");
    console.log(`Port: ${PORT}`);

    console.log("Gemini:", GEMINI_API_KEY ? "Enabled" : "Not configured");
    console.log("Groq:", GROQ_API_KEY ? "Enabled" : "Not configured");
    console.log("OpenAI:", OPENAI_API_KEY ? "Enabled" : "Not configured");
});

server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;