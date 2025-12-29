import { 
  PenTool, Briefcase, Palette, Zap, Heart, 
  LucideIcon 
} from "lucide-react";

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: "primary" | "secondary" | "accent" | "muted";
}

export const categories: Category[] = [
  {
    id: "writing",
    title: "Writing Ideas",
    description: "Story plots, character development, and creative writing prompts",
    icon: PenTool,
    color: "primary",
  },
  {
    id: "business",
    title: "Business Ideas",
    description: "Startup concepts, product innovations, and venture opportunities",
    icon: Briefcase,
    color: "secondary",
  },
  {
    id: "creative",
    title: "Creative Projects",
    description: "Art, photography, DIY, and design project inspiration",
    icon: Palette,
    color: "accent",
  },
  {
    id: "challenge",
    title: "Creative Challenges",
    description: "Daily or weekly challenges for drawing, writing, coding",
    icon: Zap,
    color: "primary",
  },
  {
    id: "personal",
    title: "Personal Development",
    description: "Self-improvement, new hobbies, habits, and life goals",
    icon: Heart,
    color: "secondary",
  },
];

export const topics: Record<string, string[]> = {
  writing: ["Fiction", "Non-Fiction", "Poetry", "Screenplay", "Blog", "Journalism"],
  business: ["Technology", "E-commerce", "Services", "SaaS", "Retail", "Health", "Education"],
  creative: ["Digital Art", "Photography", "Crafts", "Music", "Video", "Design"],
  challenge: ["30-Day", "Weekly Sprint", "Skill Building", "Collaboration", "Speed Run"],
  personal: ["Health", "Career", "Relationships", "Mindfulness", "Learning", "Productivity"],
};

export const skillLevels = ["Beginner", "Intermediate", "Advanced", "Expert"];

export const moods = [
  { id: "inspired", label: "Feeling Inspired ✨", emoji: "✨" },
  { id: "adventurous", label: "Feeling Adventurous 🚀", emoji: "🚀" },
  { id: "calm", label: "Calm & Reflective 🧘", emoji: "🧘" },
  { id: "motivated", label: "Need Motivation 💪", emoji: "💪" },
  { id: "playful", label: "Feeling Playful 🎮", emoji: "🎮" },
  { id: "stressed", label: "Stressed & Need Escape 🌴", emoji: "🌴" },
];

export const ideaTypes = [
  { id: "detailed", label: "Detailed & Specific" },
  { id: "abstract", label: "Abstract & Conceptual" },
  { id: "actionable", label: "Quick & Actionable" },
];

export interface SavedIdea {
  id: string;
  idea: string;
  category: string;
  topic?: string;
  mood?: string;
  createdAt: Date;
  rating?: number;
}
