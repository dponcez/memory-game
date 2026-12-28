import { states } from 'variables/constants.js';
import { getCpuProfileByStage } from './cpuProfileStage.js';

export function rememberCardsForCpu(card){
  if(!card || card.classList.contains('matched')) return;
  const index = card.dataset.index;
  const value = card.dataset.card;
  const { memorySlots } = getCpuProfileByStage();

  states.cpuMemory = states.cpuMemory.filter(entry => entry.index !== index);
  states.cpuMemory.push({ index, value });
  while(states.cpuMemory.length > memorySlots) states.cpuMemory.shift();
}