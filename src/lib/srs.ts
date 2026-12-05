import type { Vocabulary } from "@/lib/types";

export interface SRSCard {
  vocabId: string;
  ru: string;
  fa: string;
  ipa: string;
  ease: number;
  interval: number;
  repetitions: number;
  dueAt: number;
}

const STORAGE_KEY = "ruspath-srs-cards";

export function getCards(): SRSCard[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveCards(cards: SRSCard[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

export function addCards(vocab: Vocabulary[]) {
  const existing = getCards();
  const existingIds = new Set(existing.map((c) => c.vocabId));
  const newCards: SRSCard[] = vocab
    .filter((v) => !existingIds.has(v.id))
    .map((v) => ({
      vocabId: v.id,
      ru: v.ru,
      fa: v.fa,
      ipa: v.ipa,
      ease: 2.5,
      interval: 0,
      repetitions: 0,
      dueAt: Date.now(),
    }));
  const updated = [...existing, ...newCards];
  saveCards(updated);
  return updated;
}

export function reviewCard(cardId: string, quality: 0 | 1 | 2 | 3) {
  const cards = getCards();
  const card = cards.find((c) => c.vocabId === cardId);
  if (!card) return;

  if (quality === 0) {
    card.repetitions = 0;
    card.interval = 0;
    card.dueAt = Date.now() + 10 * 60 * 1000;
  } else {
    card.repetitions += 1;
    if (quality === 1) {
      card.interval = 1;
    } else if (quality === 2) {
      card.interval = card.repetitions === 1 ? 1 : card.interval * card.ease;
    } else {
      card.ease += 0.15;
      card.interval = card.repetitions === 1 ? 3 : card.interval * card.ease;
    }
    card.dueAt = Date.now() + card.interval * 24 * 60 * 60 * 1000;
  }

  const updated = cards.map((c) => (c.vocabId === cardId ? card : c));
  saveCards(updated);
}

export function getDueCards(): SRSCard[] {
  const cards = getCards();
  const now = Date.now();
  return cards.filter((c) => c.dueAt <= now);
}
