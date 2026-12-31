import type { ComponentType } from "react";
import { Clock, Star, Trophy } from "@/components/icons";

export interface StoryFeature {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

export const STORY_FEATURES: StoryFeature[] = [
  {
    icon: Star,
    title: "GIA & IGI Certified",
    description: "Every diamond independently graded",
  },
  {
    icon: Trophy,
    title: "Ethically Sourced",
    description: "Fully traceable, conflict-free materials",
  },
  {
    icon: Clock,
    title: "Lifetime Polish & Warranty",
    description: "Complimentary care, for as long as you own it",
  },
];
