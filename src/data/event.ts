export type Track = {
  number: string;
  name: string;
  discipline: string;
  description: string;
  accent: "yellow" | "magenta" | "violet" | "cyan";
  mark: string;
};

export const event = {
  name: "Kalpdrishya",
  season: "02",
  tagline: "72 Hours Filmmaking Challenge",
  registrationCloses: "18 January 2027",
  challengeWindow: "24–27 January 2027",
  resultsDate: "2 February 2027",
  teamSize: "3–6 students",
  fee: "₹499 per team",
  prizePool: "₹50,000",
  organizer: "Social Media Cell",
  sponsor: "SiliconTech",
  instagram: "@kalpdrishya",
  email: "hello@kalpdrishya.in",
  registrationUrl: "",
};

export const navigation = [
  { label: "Home", href: "#home", time: "00:00" },
  { label: "The challenge", href: "#challenge", time: "00:08" },
  { label: "Tracks", href: "#tracks", time: "00:18" },
  { label: "The 72 hours", href: "#hours", time: "00:36" },
  { label: "Prizes & dates", href: "#prizes", time: "00:54" },
  { label: "FAQ", href: "#faq", time: "01:08" },
] as const;

export const tracks: Track[] = [
  {
    number: "01",
    name: "Cut",
    discipline: "Video Editing",
    description: "Shape raw moments into rhythm, tension and a story worth replaying.",
    accent: "yellow",
    mark: "⌁",
  },
  {
    number: "02",
    name: "Design",
    discipline: "Graphic Design",
    description: "Build the film’s visual world and frame it in one unforgettable poster.",
    accent: "magenta",
    mark: "◇",
  },
  {
    number: "03",
    name: "Write",
    discipline: "Content Writing",
    description: "Turn a surprise prompt into a script with voice, shape and purpose.",
    accent: "violet",
    mark: "Aa",
  },
  {
    number: "04",
    name: "Think",
    discipline: "Media Strategy",
    description: "Find the audience, craft the hook and make every release moment count.",
    accent: "cyan",
    mark: "◎",
  },
];

export const milestones = [
  {
    hour: "00",
    label: "Brief drop",
    detail: "Open the prompt. Pick a direction. Start the clock.",
  },
  { hour: "12", label: "Write", detail: "Lock the idea, screenplay and shot list." },
  { hour: "36", label: "Shoot", detail: "Call action. Chase light. Capture the story." },
  { hour: "60", label: "Cut + design", detail: "Edit the film and build its poster in parallel." },
  { hour: "72", label: "Submit", detail: "Export, check, upload. Make the deadline." },
];

export const faqs = [
  {
    question: "Who can enter?",
    answer:
      "For this prototype, the challenge is open to currently enrolled college students. Final eligibility and ID requirements will be confirmed in the official rules.",
  },
  {
    question: "Do we enter one track or all four?",
    answer:
      "One crew makes one film. The four tracks represent the superpowers behind it: writing, shooting and editing, visual design, and media strategy.",
  },
  {
    question: "What does each team submit?",
    answer:
      "A short original film, one official movie poster, complete team credits and the release copy requested in the final brief.",
  },
  {
    question: "How will entries be judged?",
    answer:
      "Story, craft, originality, use of the surprise prompt and the strength of the complete campaign will all count. Final weights are coming with the rules.",
  },
  {
    question: "How do we submit?",
    answer:
      "A submission link will go live when the 72-hour clock starts. Teams will upload their film and poster, then confirm the final links before the deadline.",
  },
];
