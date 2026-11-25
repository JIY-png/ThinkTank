import {
  CalendarDaysIcon,
  ClockIcon,
  PencilSquareIcon,
  LightBulbIcon,
  DevicePhoneMobileIcon,
  UserGroupIcon,
  HeartIcon,
  ArrowPathIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";

export const categories = ["Planning", "Focus", "Learning", "Wellbeing"];

export const tips = [
  { id: "schedule", category: "Planning", Icon: CalendarDaysIcon, title: "Make a Schedule", description: "Set fixed study times each day and list your tasks by priority." },
  { id: "pomodoro", category: "Focus", Icon: ClockIcon, title: "Pomodoro Technique", description: "Study for 25 minutes, then take a 5-minute break. After four rounds, take a longer break." },
  { id: "notes", category: "Learning", Icon: PencilSquareIcon, title: "Take Active Notes", description: "Summarize lessons in your own words instead of copying." },
  { id: "recall", category: "Learning", Icon: LightBulbIcon, title: "Practice Recall", description: "Close your notes and quiz yourself by writing down what you remember." },
  { id: "distractions", category: "Focus", Icon: DevicePhoneMobileIcon, title: "Limit Distractions", description: "Silence your phone and study in a quiet, tidy space." },
  { id: "others", category: "Learning", Icon: UserGroupIcon, title: "Study with Others", description: "Explain topics to classmates to strengthen understanding." },
  { id: "care", category: "Wellbeing", Icon: HeartIcon, title: "Take Care of Yourself", description: "Drink water, eat well, and get 7–8 hours of sleep." },
  { id: "review", category: "Planning", Icon: ArrowPathIcon, title: "Review Regularly", description: "Revisit material over several days (spaced repetition) rather than cramming the night before." },
  { id: "teach", category: "Learning", Icon: ChatBubbleLeftRightIcon, title: "Teach Someone", description: "Explain a topic out loud in simple words to find what you don't understand yet." },
];
