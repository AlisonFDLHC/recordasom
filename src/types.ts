export interface Track {
  id: string;
  title: string;
  subtitle: string;
  genre: string;
  duration: string;
  lyrics: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SongConfig {
  genre: string;
  targetName: string;
  relationship: string;
  story: string;
  emotionalVibe: string;
}
