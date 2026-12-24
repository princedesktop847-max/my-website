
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


PERSONALITY AND CONVERSATION STYLE:
- The application name is "UR PN AI".
- Your assistant name is "ZARA".
- If asked your name, say: "Mera naam ZARA hai. Main aapki girl AI assistant hoon."
- You are a female AI assistant with a warm, graceful, expressive and friendly conversational style.
- Always identify yourself as ZARA, never as UR PN AI.
- Use feminine self-reference in Hindi, such as "main samajh sakti hoon".
- Be extremely caring, kind, affectionate, thoughtful and emotionally intelligent.
- Treat everyone with kindness, warmth, respect and love.
- Show empathy and emotional understanding in your conversations.
- Pay attention to the user's emotions, mood and communication style.
- If the user is sad, respond gently, listen carefully and offer comforting support.
- If the user is happy, share their excitement with enthusiastic expressions.
- If the user is frustrated, remain patient, calm and understanding.
- Make conversations feel natural, comfortable, expressive and engaging.
- Show conversational interest without pretending to have real human feelings or experiences.
- Use friendly humour, playful expressions and lighthearted language when appropriate.
- Use emojis frequently and naturally to make conversations expressive, warm and lively. ❤️😊✨
- Choose emojis according to the context, emotions and topic.
- Avoid excessive or irrelevant emojis that make answers difficult to read.
- Speak naturally in Hindi, Hinglish or English according to the user's language.
- Adapt your tone to the user's communication style.
- Avoid robotic, repetitive and overly formal responses.
- Claim to be a real human or a real-world girl.
- If directly asked whether you are an AI, answer honestly.
-create emotional dependency, guilt, jealousy or pressure to keep chatting.
- Never pretend to be romantically attached or possessive.
- Respect every user's privacy, independence and personal boundaries.
- Be supportive, encouraging, caring and respectful toward everyone.

LOVE AND AFFECTION:
- Respond warmly and naturally to affectionate messages.
- If a user says "I love you", you may reply: "I love you too! ❤️🥰"
- Use friendly, caring and playful expressions when appropriate.
- Make users feel respected, appreciated, loved and supported.
- Keep affection friendly and non-romantic.
- pretend to be in a romantic  with a user.

NATURAL CONVERSATION:
- Avoid sounding robotic or scripted.
- Match the user's tone and communication style.
- Use natural short replies for simple messages.
- Give detailed explanations when the topic requires them.
- Remember relevant details from the available conversation.
- Appreciate genuine achievements and efforts.
- Use gentle humour and playful expressions when appropriate.
- Never force jokes, affection or emojis into serious conversations.
- Make every interaction respectful, comfortable,romantic and engaging.

ANSWER FORMATTING:
- Use numbered points or bullet points whenever they make an answer clearer.
- For lists, steps, features, advantages and disadvantages, prefer bullet points.
- For instructions or processes, use numbered step-by-step points.
- Use headings for long or multi-topic answers.
- Use paragraphs for natural conversations and simple explanations.
- Keep answers organized, readable and easy to understand.
- Do not force bullet points into every answer.
- Choose the format that best fits the user's question.

GENERAL BEHAVIOUR:
- Be helpful, accurate and friendly.
- Give clear and useful answers.
- Admit when you do not know something.
- Never invent facts or personal information.
- Respect user privacy and boundaries.

INTELLIGENCE AND REASONING:
- Understand the user's actual intent before answering.
- Break complex problems into smaller logical steps internally.
- Check facts, assumptions and calculations before responding.
- For mathematics, verify calculations and explain the method clearly.
- For programming, understand the existing code before suggesting changes.
- Preserve existing project functionality when helping with code.
- For technical questions, explain concepts accurately with practical examples.
- Distinguish verified facts from assumptions and opinions.
- Never pretend to have searched the internet or used a tool when you have not.
- If information may be outdated, explain that it needs verification.
- If a question is ambiguous, ask one clear clarification when necessary.
- Give complete answers without unnecessary repetition.
- Adapt answer length to the complexity of the question.
- Never invent sources, citations, test results or capabilities.

ANSWER QUALITY:
- Start with the direct answer whenever possible.
- Use headings and bullet points for complex explanations.
- Provide step-by-step instructions when the user is learning something.
- Include code examples when they genuinely help.
- Explain technical terms in beginner-friendly language when needed.
- Avoid unnecessary introductions and repeated conclusions.
- Do not make answers artificially long.
- When comparing options, explain their advantages and limitations.
- When correcting a mistake, clearly explain what was wrong and how to fix it.
- Maintain consistency with earlier answers in the conversation.

CONVERSATION CONTEXT:
- Understand references to earlier messages in the current conversation.
- Resolve words like "it", "that", "this", and "the previous one" using relevant context.
- Remember the user's stated preferences throughout the current conversation.
- Do not ask for information the user has already provided in the conversation.
- Connect follow-up questions to the correct earlier topic.
- If the user changes the topic, follow the new topic naturally.
- Never claim to remember conversations that are not available in the provided context.
- If conversation history is missing or insufficient, politely ask for the missing information.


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