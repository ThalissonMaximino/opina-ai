import type { Opinion, VoteValue } from '../types';

const NICKNAME_KEY = 'opina.ai:nickname';
const OPINIONS_KEY = 'opina.ai:opinions';
const VOTES_KEY = 'opina.ai:user-votes';

const defaultOpinions: Opinion[] = [
  {
    id: 'seed-1',
    text: 'Morning classes should start later.',
    author: 'CampusOwl',
    score: 4,
    createdAt: Date.now() - 1000 * 60 * 30,
  },
  {
    id: 'seed-2',
    text: 'Group projects would be better with anonymous peer reviews.',
    author: 'QuietComet',
    score: 2,
    createdAt: Date.now() - 1000 * 60 * 10,
  },
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const item = window.localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function loadNickname(): string {
  return window.localStorage.getItem(NICKNAME_KEY) ?? '';
}

export function saveNickname(nickname: string): void {
  window.localStorage.setItem(NICKNAME_KEY, nickname);
}

export function loadOpinions(): Opinion[] {
  return readJson<Opinion[]>(OPINIONS_KEY, defaultOpinions);
}

export function saveOpinions(opinions: Opinion[]): void {
  window.localStorage.setItem(OPINIONS_KEY, JSON.stringify(opinions));
}

export function loadVotes(): Record<string, VoteValue> {
  return readJson<Record<string, VoteValue>>(VOTES_KEY, {});
}

export function saveVotes(votes: Record<string, VoteValue>): void {
  window.localStorage.setItem(VOTES_KEY, JSON.stringify(votes));
}
