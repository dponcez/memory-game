export function resolveCardPair(firstCard, secondCard, cpuMemory){
  const isMatch = firstCard.value === secondCard.value;

  if(!isMatch) return { isMatch, cpuMemory };

  const matchedIndexes = new Set([firstCard.index, secondCard.index]);

  return {
    isMatch,
    cpuMemory: cpuMemory.filter(({ index }) => !matchedIndexes.has(index))
  };
}
