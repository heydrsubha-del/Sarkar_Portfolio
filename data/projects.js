/*
 * Project content. Edit here to update the site; no HTML changes needed.
 * Only confirmed facts are listed. Empty arrays/strings are simply not shown.
 * Screenshots: add { src: "assets/images/projects/<id>/<file>.png", alt: "..." } entries.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "algorithmistic",
    name: "Algorithmistic",
    flagship: true,
    category: "AI / Cybersecurity / Digital Forensics",
    icon: "shield",
    summary: "An AI-powered email threat detection and forensic intelligence platform that analyses suspicious emails and produces evidence-based investigation reports.",
    tags: ["Python", "Streamlit", "Supabase", "Ollama", "Qwen", "PostgreSQL"],
    repo: "https://github.com/heydrsubha-del/SMART-INDIA-HACKATHON-PROJECT-26106",
    demo: "https://sarkar000algorithmistic.streamlit.app/",
    image: "assets/images/projects/algorithmistic/logo.png",
    overview: "Algorithmistic is my major project: an AI-powered email threat detection and forensic intelligence platform. It brings email threat detection, attachment forensics and AI-assisted investigation together in one Streamlit application.",
    problem: "Email-borne attacks such as phishing and Business Email Compromise are difficult to investigate by hand. The evidence is scattered across message headers, links, QR codes, HTML content and attachments, and connecting it into a clear, defensible picture takes time and expertise.",
    solution: "Algorithmistic inspects emails for multiple threat types, links related evidence together, and uses a locally run language model (Ollama with Qwen) to help generate evidence-based forensic reports, with Supabase / PostgreSQL providing data storage.",
    architecture: [
      { title: "Interface", text: "Streamlit dashboard built in Python for submitting emails and reviewing findings." },
      { title: "Analysis layer", text: "Python detection and forensic modules for phishing, BEC, QR, HTML smuggling and attachment analysis." },
      { title: "AI layer", text: "Local language model (Qwen via Ollama) for agentic investigation and report generation." },
      { title: "Data layer", text: "Supabase with PostgreSQL for storing and correlating threat data." }
    ],
    stack: ["Python", "Streamlit", "Supabase", "Ollama", "Qwen", "PostgreSQL"],
    features: [
      "Phishing detection",
      "Business Email Compromise (BEC) detection",
      "QR phishing detection",
      "HTML smuggling detection",
      "Advanced attachment forensics",
      "Attack DNA and campaign fingerprinting",
      "Entity intelligence graph",
      "Agentic AI investigation",
      "Threat intelligence correlation",
      "Origin-IP hop mapping with VPN / Tor exit-node detection",
      "Evidence-based forensic reporting"
    ],
    workflow: [],
    objectives: [],
    screenshots: [],
    note: "These are capabilities designed and developed in the project. They are not presented as production-verified, and no performance figures are claimed."
  },
  {
    id: "jarvis",
    name: "Jarvis",
    flagship: false,
    category: "AI / Android / Voice Assistant",
    icon: "mic",
    summary: "An Android-based AI voice assistant project built around Kotlin, Jetpack Compose, Gemini Flash and LiveKit.",
    tags: ["Kotlin", "Jetpack Compose", "Gemini Flash", "LiveKit", "FastAPI / Node.js"],
    repo: "https://github.com/heydrsubha-del/JARVIS-AI-ASSISTANT",
    status: "In development",
    overview: "Jarvis is an Android voice assistant project. It explores how a native Android interface, a real-time audio layer and a Gemini language model can be combined into a conversational assistant.",
    problem: "",
    solution: "",
    architecture: [
      { title: "Android client", text: "Kotlin and Jetpack Compose user interface and audio capture." },
      { title: "Real-time voice", text: "LiveKit for streaming audio between the app and the backend." },
      { title: "Backend", text: "FastAPI or Node.js service that coordinates the session." },
      { title: "AI model", text: "Gemini Flash for understanding and generating responses." }
    ],
    stack: ["Kotlin", "Jetpack Compose", "Gemini Flash", "LiveKit", "FastAPI / Node.js"],
    features: [],
    workflow: [
      "The user speaks to the Android app.",
      "Audio is streamed in real time through LiveKit.",
      "The backend passes the request to Gemini Flash.",
      "The generated response is returned to the app and spoken back to the user."
    ],
    objectives: [
      "Build a native Android voice assistant interface with Jetpack Compose.",
      "Achieve low-latency voice interaction using LiveKit.",
      "Integrate Gemini Flash for conversational responses."
    ],
    screenshots: [
      { src: "assets/images/projects/jarvis/jarvis-1-connect.jpg", alt: "Jarvis home screen with a Connect to JARVIS button, mute and hang-up controls, and a wake word detection placeholder" },
      { src: "assets/images/projects/jarvis/jarvis-2-connected.jpg", alt: "Jarvis connected screen with a live voice waveform, a short conversation transcript, and mute and disconnect buttons" },
      { src: "assets/images/projects/jarvis/jarvis-3-confirm.jpg", alt: "Jarvis confirmation prompt asking to confirm or cancel an automation, with a connected status indicator" }
    ],
    note: "Jarvis is currently in active development. This page describes the concept, stack and intended voice workflow and does not claim completed functionality; it will be updated as the project progresses."
  },
  {
    id: "dna-mutation-detector",
    name: "DNA Mutation Detector",
    flagship: false,
    category: "Computational Biology / Software Development",
    icon: "dna",
    summary: "A project that combines programming with biological concepts around DNA mutation detection.",
    tags: ["Computational Biology", "Software Development"],
    repo: "",
    status: "In development",
    overview: "DNA Mutation Detector sits where my two fields meet: computer science and the biological sciences. It applies programming to a biological question, the detection of mutations in DNA.",
    problem: "",
    solution: "",
    architecture: [],
    stack: [],
    features: [],
    workflow: [],
    objectives: [],
    screenshots: [
      { src: "assets/images/projects/dna-mutation-detector/dna-1-analyze.jpg", alt: "DNA Mutation Detector interface for entering or uploading a DNA sequence, with sample sequences and an Analyze Sequence button" },
      { src: "assets/images/projects/dna-mutation-detector/dna-2-findings.jpg", alt: "Mutation findings screen listing example differences between a reference and observed sequence, labelled as example data" },
      { src: "assets/images/projects/dna-mutation-detector/dna-3-comparison.jpg", alt: "Sequence comparison screen aligning reference and observed bases at a highlighted position, labelled as an illustrative example" }
    ],
    note: "This project is currently in development. Technical details, methods and results will be added once confirmed; no algorithms or scientific findings are claimed here, and the screenshots show illustrative example data."
  }
];
