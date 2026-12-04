/*
 * Skills, grouped by category. No percentages.
 * level: "hands-on" (used in projects or coursework) | "familiar" (working knowledge)
 *        | "learning" (actively studying) | "interest" (not a skill rating)
 * Adjust levels here to match your own assessment.
 */
window.PORTFOLIO_SKILLS = [
  {
    title: "Programming & Development", icon: "code",
    text: "Writing practical software and sharpening problem-solving fundamentals.",
    items: [
      { name: "Python", level: "hands-on" },
      { name: "Software Development", level: "hands-on" },
      { name: "Problem Solving", level: "hands-on" },
      { name: "C Programming", level: "familiar" },
      { name: "Data Structures & Algorithms", level: "learning" }
    ]
  },
  {
    title: "AI & Technology", icon: "spark",
    text: "Building applications around language models and AI services.",
    items: [
      { name: "AI Application Development", level: "hands-on" },
      { name: "Ollama", level: "hands-on" },
      { name: "Qwen", level: "hands-on" },
      { name: "Gemini", level: "familiar" },
      { name: "Artificial Intelligence", level: "familiar" }
    ]
  },
  {
    title: "Infrastructure & Data", icon: "layers",
    text: "Storing data and learning how applications are shipped.",
    items: [
      { name: "Supabase", level: "hands-on" },
      { name: "PostgreSQL", level: "hands-on" },
      { name: "Docker", level: "learning" },
      { name: "Kubernetes", level: "learning" }
    ]
  },
  {
    title: "Academic & Scientific", icon: "flask",
    text: "The biological sciences side of my interdisciplinary background.",
    items: [
      { name: "Human Physiology", level: "hands-on" },
      { name: "Research & Scientific Writing", level: "hands-on" },
      { name: "Analytical Thinking", level: "hands-on" },
      { name: "Technical Presentations", level: "hands-on" },
      { name: "Biomedical Sciences", level: "familiar" }
    ]
  },
  {
    title: "Interests & Soft Skills", icon: "users",
    text: "How I work with others, and what I enjoy outside coursework.",
    items: [
      { name: "Teamwork", level: "hands-on" },
      { name: "Communication", level: "hands-on" },
      { name: "Continuous Learning", level: "hands-on" },
      { name: "Drone Photography", level: "interest" }
    ]
  }
];

window.PORTFOLIO_LEVELS = {
  "hands-on": { label: "Hands-on", hint: "used in projects or coursework" },
  "familiar": { label: "Familiar", hint: "working knowledge" },
  "learning": { label: "Learning", hint: "actively studying" },
  "interest": { label: "Interest", hint: "" }
};
