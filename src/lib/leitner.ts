export type StudyCard = {
  id: string;
  box: number;
  created_at: string;
};

export function getNextBox(currentBox: number, correct: boolean): number {
  if (!correct) return 1;
  return Math.min(currentBox + 1, 5);
}

export function sortCardsForStudy<T extends StudyCard>(cards: T[]): T[] {
  return [...cards].sort((a, b) => {
    if (a.box !== b.box) return a.box - b.box;

    return (
      new Date(a.created_at).getTime() -
      new Date(b.created_at).getTime()
    );
  });
}
