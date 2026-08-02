import { CAREER_BLOCKS } from "@/data";
import {
  ELECTIVE_SUBJECTS,
  SUBJECT_CAREER_HINTS,
  type ElectiveSubjectId,
} from "@/data/subjectLab";
import type { CareerBlock } from "@/types";

export interface MatchedCombination {
  text: string;
  score: number;
  blockId: string;
  blockName: string;
}

export interface BlockMatch {
  block: CareerBlock;
  score: number;
  matchedCombinations: MatchedCombination[];
  overlapsAssessment: boolean;
}

export interface SubjectMatchResult {
  blocks: BlockMatch[];
  topCombinations: MatchedCombination[];
  careerHints: string[];
  selectedNames: string[];
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function subjectHitsCombo(
  subjectId: ElectiveSubjectId,
  comboText: string
): boolean {
  const subject = ELECTIVE_SUBJECTS.find((s) => s.id === subjectId);
  if (!subject) return false;
  const hay = normalize(comboText);
  return subject.keywords.some((kw) => hay.includes(normalize(kw)));
}

function scoreCombination(
  selected: ElectiveSubjectId[],
  comboText: string
): number {
  return selected.reduce(
    (sum, id) => sum + (subjectHitsCombo(id, comboText) ? 1 : 0),
    0
  );
}

export function matchSubjectsToBlocks(
  selected: ElectiveSubjectId[],
  suggestedBlocks: string[] = []
): SubjectMatchResult {
  const selectedNames = selected.map(
    (id) => ELECTIVE_SUBJECTS.find((s) => s.id === id)?.name ?? id
  );

  if (selected.length === 0) {
    return {
      blocks: [],
      topCombinations: [],
      careerHints: [],
      selectedNames,
    };
  }

  const allCombos: MatchedCombination[] = [];
  const blocks: BlockMatch[] = [];

  for (const block of CAREER_BLOCKS) {
    const matchedCombinations: MatchedCombination[] = [];

    for (const combo of block.combinations) {
      const score = scoreCombination(selected, combo);
      if (score > 0) {
        const item: MatchedCombination = {
          text: combo,
          score,
          blockId: block.id,
          blockName: block.name,
        };
        matchedCombinations.push(item);
        allCombos.push(item);
      }
    }

    matchedCombinations.sort((a, b) => b.score - a.score);
    const blockScore = matchedCombinations.reduce(
      (sum, c) => sum + c.score,
      0
    );

    if (blockScore > 0) {
      blocks.push({
        block,
        score: blockScore,
        matchedCombinations: matchedCombinations.slice(0, 6),
        overlapsAssessment: suggestedBlocks.includes(block.id),
      });
    }
  }

  blocks.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const aBoost = a.overlapsAssessment ? 1 : 0;
    const bBoost = b.overlapsAssessment ? 1 : 0;
    return bBoost - aBoost;
  });

  allCombos.sort((a, b) => b.score - a.score);
  const topCombinations = allCombos.slice(0, 8);

  const hintSet = new Set<string>();
  for (const id of selected) {
    for (const hint of SUBJECT_CAREER_HINTS[id]) {
      hintSet.add(hint);
    }
  }

  return {
    blocks: blocks.slice(0, 4),
    topCombinations,
    careerHints: Array.from(hintSet).slice(0, 8),
    selectedNames,
  };
}

export function setsEqual(
  a: ElectiveSubjectId[],
  b: ElectiveSubjectId[]
): boolean {
  if (a.length !== b.length) return false;
  const sa = [...a].sort();
  const sb = [...b].sort();
  return sa.every((v, i) => v === sb[i]);
}
