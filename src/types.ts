export type VoteValue = -1 | 0 | 1;

export interface Opinion {
  id: string;
  text: string;
  author: string;
  score: number;
  createdAt: number;
}
