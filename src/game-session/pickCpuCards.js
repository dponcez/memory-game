import { getHTMLRefs } from 'variables/globals.js';
import { states } from 'variables/constants.js';
import { getCpuProfileByStage } from './cpuProfileStage.js';

export function pickCpuCards(){
  const { grid } = getHTMLRefs();
  const candidates = [...grid.querySelectorAll('.card:not(.matched):not(.active)')];

  if(candidates.length < 2) return [];

  const validIds = new Set(candidates.map(element => element.dataset.index));
  states.cpuMemory = states.cpuMemory.filter(entry => validIds.has(entry.index));

  const { recallChance } = getCpuProfileByStage();
  const byValue = new Map();
  let knownPair = null;

  for(const entry of states.cpuMemory){
    const list = byValue.get(entry.value) ?? [];
    list.push(entry.index);
    byValue.set(entry.value, list);

    if(list.length >= 2){
      knownPair = [list[0], list[1]];
      break
    }
  }

  const byIndex = new Map(candidates.map(element => [element.dataset.index, element]));
  if(knownPair && Math.random() < recallChance){
    const a = byIndex.get(knownPair[0]);
    const b = byIndex.get(knownPair[1]);
    if(a && b) return [a, b];
  }

  const first = candidates[Math.floor(Math.random() * candidates.length)];
  const rest = candidates.filter(element => element !== first);
  const seconds = rest[Math.floor(Math.random() * rest.length)];
  return [first, seconds];
}