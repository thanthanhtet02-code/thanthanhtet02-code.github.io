import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "consultation",
    name: "Fitness Consultation",
    image: "/images/training-action-v2.webp",
    imageAlt: "Coach discussing a personalised training plan with a client.",
    imagePosition: "50% 36%",
    shortDescription:
      "A focused conversation to understand your goals, experience, schedule, and the support that would suit you best.",
    fullDescription:
      "The consultation gives you space to talk through your goals, training history, questions, and preferred schedule before choosing a coaching format.",
    audience: [
      "You are unsure which coaching option fits your goals.",
      "You want to ask practical questions before committing.",
      "You are returning to exercise and want a clear next step.",
    ],
    features: [
      "Goal discussion",
      "Training history review",
      "Coaching recommendation",
      "Approximately 30 minutes",
    ],
    howItWorks: [
      "Submit your enquiry with your goals and availability.",
      "The trainer reviews your starting point before replying.",
      "You discuss the best next step together.",
    ],
    format: "Online or phone consultation",
    duration: "Approximately 30 minutes",
    priceLabel: "S$35 consultation",
    communication: "Follow-up by your preferred contact method.",
    ctaLabel: "Book a Consultation",
    ctaHref: "/book",
    faqQuestion: "Is the consultation a confirmed training booking?",
    faqAnswer:
      "No. It is a request so the trainer can understand your needs and follow up with suitable options.",
  },
  {
    id: "personal-training",
    name: "One-to-One Personal Training",
    image: "/images/hero-trainer.png",
    imageAlt: "Coach guiding a client through a controlled squat.",
    imagePosition: "66% 44%",
    shortDescription:
      "Personal coaching for clients who want direct guidance, clear instruction, and a programme built around their progress.",
    fullDescription:
      "One-to-one sessions combine coaching, technique feedback, and structured progression for clients who want live support and accountability.",
    audience: [
      "You want direct coaching and in-session feedback.",
      "You are learning exercises and want safe technique.",
      "You want a plan that adapts as you progress.",
    ],
    features: [
      "Personalised sessions",
      "Exercise technique coaching",
      "Programme adjustments",
      "Progress reviews",
    ],
    howItWorks: [
      "Start with a consultation and movement discussion.",
      "Agree session frequency, location, and training focus.",
      "Train with ongoing progression and regular reviews.",
    ],
    format: "In-person personal training",
    duration: "55 minutes",
    priceLabel: "From S$118 / session",
    communication: "Session planning and progress updates between agreed check-ins.",
    ctaLabel: "Explore Personal Training",
    ctaHref: "/coaching#personal-training",
    faqQuestion: "Do I need to know how to use gym equipment first?",
    faqAnswer:
      "No. Technique, equipment setup, and safe progression can be part of your sessions.",
  },
  {
    id: "online-coaching",
    name: "Online Coaching",
    image: "/images/client-aisha-rahman.webp",
    imageAlt: "Client training independently with a structured programme.",
    imagePosition: "50% 28%",
    shortDescription:
      "Structured coaching for clients who train independently but want a personalised programme, accountability, and regular support.",
    fullDescription:
      "Online coaching is designed for clients who can complete sessions independently while still receiving a structured plan and consistent review.",
    audience: [
      "You want to train around a flexible schedule.",
      "You already have access to a gym or home equipment.",
      "You want programming, accountability, and technique guidance.",
    ],
    features: [
      "Personalised programme",
      "Scheduled check-ins",
      "Progress review",
      "Training guidance",
    ],
    howItWorks: [
      "Share goals, equipment, schedule, and training history.",
      "Receive a programme matched to your current level.",
      "Review progress and adjust the plan through check-ins.",
    ],
    format: "Online coaching",
    duration: "4-week coaching cycle",
    priceLabel: "S$249 / month",
    communication: "Scheduled check-ins and agreed support channels.",
    ctaLabel: "Explore Online Coaching",
    ctaHref: "/coaching#online-coaching",
    faqQuestion: "Can online coaching work if I train at home?",
    faqAnswer:
      "Yes, if your programme is designed around the space and equipment you actually have.",
  },
  {
    id: "strength-foundations",
    name: "Strength Foundations",
    image: "/images/client-mei-lin.webp",
    imageAlt: "Client building confidence with foundational strength training.",
    imagePosition: "50% 18%",
    shortDescription:
      "A four-session entry point for learning the essential movement patterns and building a confident gym routine.",
    fullDescription:
      "Strength Foundations is a focused starter block for new or returning trainees. Each session builds practical skill around the movements you will use most.",
    audience: [
      "You are new to strength training or returning after time away.",
      "You want to feel confident using free weights and gym equipment.",
      "You prefer a defined starter block before ongoing coaching.",
    ],
    features: [
      "Four progressive sessions",
      "Movement pattern coaching",
      "Starter programme",
      "Technique recap notes",
    ],
    howItWorks: [
      "Begin with a short movement and goal assessment.",
      "Complete four sessions covering your key movement patterns.",
      "Leave with a practical plan for your next training phase.",
    ],
    format: "In-person starter block",
    duration: "4 x 55-minute sessions",
    priceLabel: "S$420 / 4 sessions",
    communication: "Session notes and a final starter programme are included.",
    ctaLabel: "Build Your Foundation",
    ctaHref: "/coaching#strength-foundations",
    faqQuestion: "Is Strength Foundations only for complete beginners?",
    faqAnswer:
      "No. It also suits people returning after a long break who want to rebuild technique and confidence.",
  },
  {
    id: "partner-training",
    name: "Partner Training",
    image: "/images/client-daniel-koh.webp",
    imageAlt: "Training partner completing a coached strength session.",
    imagePosition: "38% 22%",
    shortDescription:
      "Structured coaching for two people who want expert guidance, shared momentum, and programming that respects individual levels.",
    fullDescription:
      "Partner Training lets two people train together without receiving a one-size-fits-all session. Exercises and progressions are adjusted for each person.",
    audience: [
      "You want to train with a partner, friend, or colleague.",
      "You value shared accountability with individual coaching.",
      "You want a more social way to build consistency.",
    ],
    features: [
      "Coaching for two",
      "Individual exercise options",
      "Shared session structure",
      "Progress reviews",
    ],
    howItWorks: [
      "Both partners share goals, experience, and availability.",
      "The trainer builds one session flow with individual variations.",
      "Progressions evolve as each partner becomes stronger.",
    ],
    format: "In-person coaching for two",
    duration: "55 minutes",
    priceLabel: "From S$78 / person",
    communication: "Shared scheduling with individual coaching notes as needed.",
    ctaLabel: "Train Together",
    ctaHref: "/coaching#partner-training",
    faqQuestion: "Do both partners need the same fitness level?",
    faqAnswer:
      "No. The session can share a structure while loads, exercises, and progressions remain individual.",
  },
  {
    id: "movement-lab",
    name: "Movement & Mobility Lab",
    image: "/images/equipment-detail-v2.webp",
    imageAlt: "Dumbbells and resistance equipment prepared for a movement session.",
    imagePosition: "50% 50%",
    shortDescription:
      "A focused movement session for improving control, usable range, and confidence in the positions your training requires.",
    fullDescription:
      "Movement & Mobility Lab examines the specific restrictions or control challenges affecting your training, then turns the findings into practical drills.",
    audience: [
      "Certain lifts or positions feel restricted or inconsistent.",
      "You want mobility work connected to your actual training.",
      "You need a focused technical review outside a full programme.",
    ],
    features: [
      "Movement screen",
      "Technique video review",
      "Targeted mobility sequence",
      "Take-home drill plan",
    ],
    howItWorks: [
      "Identify the movements and positions you want to improve.",
      "Review control, range, and technique in a coached session.",
      "Practise a concise drill sequence you can repeat independently.",
    ],
    format: "In-person movement session",
    duration: "75 minutes",
    priceLabel: "S$145 / lab",
    communication: "A concise drill plan and technique notes follow the session.",
    ctaLabel: "Book a Movement Lab",
    ctaHref: "/coaching#movement-lab",
    faqQuestion: "Is Movement & Mobility Lab physiotherapy?",
    faqAnswer:
      "No. It is fitness coaching for movement quality and technique, not diagnosis or treatment of pain or injury.",
  },
];

export const serviceComparison = [
  {
    label: "Coaching format",
    consultation: "Conversation",
    personalTraining: "Live sessions",
    onlineCoaching: "Remote plan",
  },
  {
    label: "Personalised programme",
    consultation: "Recommendation",
    personalTraining: "Included",
    onlineCoaching: "Included",
  },
  {
    label: "Live trainer support",
    consultation: "During call",
    personalTraining: "Included",
    onlineCoaching: "Not live",
  },
  {
    label: "Check-ins",
    consultation: "Follow-up only",
    personalTraining: "As agreed",
    onlineCoaching: "Scheduled",
  },
  {
    label: "Technique feedback",
    consultation: "General guidance",
    personalTraining: "In session",
    onlineCoaching: "Remote review",
  },
  {
    label: "Progress reviews",
    consultation: "Next-step recommendation",
    personalTraining: "Included",
    onlineCoaching: "Included",
  },
  {
    label: "Suitable for beginners",
    consultation: "Yes",
    personalTraining: "Yes",
    onlineCoaching: "Yes, with suitable setup",
  },
  {
    label: "Location",
    consultation: "Online or phone",
    personalTraining: "Singapore",
    onlineCoaching: "Online",
  },
  {
    label: "Starting price",
    consultation: "S$35",
    personalTraining: "From S$118 / session",
    onlineCoaching: "S$249 / month",
  },
];
