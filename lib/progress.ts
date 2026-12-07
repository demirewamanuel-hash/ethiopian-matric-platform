import { topics } from "@/lib/catalog";
import type { ProgressSummary } from "@/lib/types";

export const progressSummary: ProgressSummary = {
  topicsCompleted: 0,
  topicsTotal: topics.length,
  testsTaken: 0,
  averageScore: null,
};
