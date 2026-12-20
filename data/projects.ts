export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string[];
  technologies: string[];
  challenges: string[];
  learnings: string[];
  theme: string;
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  downloadUrl?: string;
  installationSteps?: string[];
  status: "Production" | "Active Build" | "Prototyping";
};

export const projects: Project[] = [ 
    {
    id: "01",
    title: "MEETING TRANSCRIPT\nSUMMARIZER",
    tagline: "AI Meeting Assistant with Transcripts, Summaries & RAG Chat",
    description: "An AI assistant that turns a meeting recording into a transcript, summary, action items, and a chat you can ask questions to.",
    problem: "Long meeting recordings are slow to rewatch, and important decisions, action items, and follow-ups get lost in the conversation.",
    solution: "Built an end-to-end pipeline that takes a YouTube URL or an audio/video file, transcribes it locally with OpenAI Whisper, and uses Gemini through LangChain (LCEL) to generate a bullet-point summary, action items with owner and deadline, key decisions, and open questions. The transcript is embedded locally with Hugging Face embeddings and stored in ChromaDB, so you can chat with the meeting through RAG. The full report can be exported as PDF or text.",
    architecture: [
      "YouTube URL or Audio/Video File Input (yt-dlp for YouTube Audio)",
      "Local Transcription via OpenAI Whisper",
      "LangChain LCEL Pipelines for Summary, Action Items, Decisions & Open Questions (Gemini)",
      "Transcript Chunks Embedded Locally (Hugging Face) & Stored in ChromaDB",
      "RAG Chat Chain for Question Answering Over the Meeting",
      "PDF / Text Report Export"
    ],
    technologies: ["Python", "FastAPI", "React", "OpenAI Whisper", "yt-dlp", "LangChain", "LCEL", "Gemini", "Hugging Face Embeddings", "ChromaDB", "RAG"],
    challenges: [
      "Processing long recordings, which required a long request timeout between the React frontend and the FastAPI backend.",
      "RAG chains live only in the running API process, so restarting the backend clears chat until the video is processed again."
    ],
    learnings: [
      "Building LangChain pipelines with LCEL and combining local models (Whisper, embeddings) with a hosted LLM.",
      "Connecting a Python AI pipeline to a React frontend through a FastAPI integration layer."
    ],
    theme: "violet",
    image: "/images/projects/meeting-summarizer.png.png", // TODO: add your screenshot
    githubUrl: "https://github.com/sharma8910/meeting-transcript-summarizer", // TODO: real repo link
    status: "Active Build",
  },
  {
    id: "02",
    title: "CHILD ONLINE SAFETY PROTOCOL\nAI SYSTEM",
    tagline: "Realtime AI Moderation & Threat Shield for u child from harmful website",
    description: "Refining the safety flow and product experience while shaping the final AI moderation system for young internet users.",
    problem: "Online website platforms expose younger users to harmful content, cyberbullying, and unsafe interactions without proactive realtime safeguards.",
    solution: "Building an automated safety gateway combining NLP toxicity scoring, ChromaDB vector indexing of unsafe patterns, and fast Redis state caching for immediate automated flagging and block the website access for the child, while notifying the parent and guardian in realtime.",
    architecture: [
      "Inbound Content Stream & Event Listener",
      "Fast Redis In-Memory Rate & State Check for saved domain by parents",
      "ChromaDB Vector Matching against Threat Pattern Database",
      "Multi-label NLP Classification Engine",
      "Automated Moderation & Guardian Notification Webhook and visited webpage by child"
    ],
    technologies: ["Node.js", "Python", "ChromaDB", "Redis", "FastAPI", "React", "NLP", "Toxicity Scoring", "Vector Indexing"],
    challenges: [
      "Eliminating false positives in conversational slang.",
      "Achieving sub-50ms moderation response time without blocking user message streams."
    ],
    learnings: [
      "Event-driven backend architecture using Redis pub/sub.",
      "Designing human-in-the-loop audit logs for safety moderation.",
      "learning about Saas and working of Chrome extension "
    ],
    theme: "orange",
    githubUrl: "https://github.com/sharma8910/COSP",
    status: "Production",
    image: "/images/projects/COSP.png",
    liveUrl: "https://cosp-1.onrender.com/",
    downloadUrl: "/downloads/cosp-extension.zip",
    installationSteps: [
      "Download and extract cosp-extension.zip.",
      "Open chrome://extensions in Chrome.",
      "Enable Developer mode and select Load unpacked.",
      "Select the extracted extension folder.",
      "Open the parent dashboard and add your child to generate or obtain their activation token.",
      "Open the extension, enter the token if prompted, and activate it."
    ]


  },
  {
    id: "03",
    title: "IO.SOCIAL\nREALTIME SOCIAL PLATFORM",
    tagline: "Scalable Fullstack Social Engine with WebSockets",
    description: "A realtime social platform with authentication, posts, and live interactions, powered by WebSocket for instant messaging and presence updates.",
    problem: "Traditional HTTP polling creates unnecessary server overhead and delayed user interaction in social networking applications.",
    solution: "Engineered a realtime event pipeline using WebSockets for instant message delivery, live user presence counters, and JWT-authenticated session persistence.",
    architecture: [
      "React Frontend with Custom Socket Hooks",
      "Node.js / Express Gateway with Socket.io Engine",
      "JWT Stateless Auth & Secure Cookie Management",
      "MongoDB Document Storage & Indexing",
      "Cloudinary Media Pipeline for Image Uploads"
    ],
    technologies: ["MERN", "Node.js", "Express", "MongoDB", "WebSocket", "JWT", "Cloudinary"],
    challenges: [
      "Managing WebSocket connection reconnection logic on flaky mobile networks.",
      "Handling concurrent media uploads with Cloudinary signed webhooks."
    ],
    learnings: [
      "State synchronization patterns across client and server.",
      "JWT token refresh strategies and XSS/CSRF mitigation."
    ],
    theme: "dark",
    image: "/images/projects/social-app.png",
    githubUrl: "https://github.com/sharma8910/io-social-app",
    status: "Production",
    liveUrl: " https://io-social-app-frontend.vercel.app"
  }
];
