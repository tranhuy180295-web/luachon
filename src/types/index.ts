export interface StudentInfo {
  name: string;
  school: string;
}

export interface Answer {
  questionId: number;
  value: number;
}

export interface Question {
  id: number;
  text: string;
  category: CategoryKey;
  pillar: string;
  group: string;
}

export type CategoryKey = "CP_TN" | "CP_XH" | "CA" | "SV" | "SC" | "SO";

export interface CategoryScores {
  CP_TN: number;
  CP_XH: number;
  CA: number;
  SV: number;
  SC: number;
  SO: number;
}

export interface Scenario {
  title: string;
  description: string;
  color: string;
}

export interface RatingOption {
  value: number;
  label: string;
}

export interface AssessmentSection {
  title: string;
  subtitle: string;
  questions: Question[];
}

export interface CareerBlock {
  id: string;
  name: string;
  type: string;
  combinations: string[];
  careers: string[];
}
