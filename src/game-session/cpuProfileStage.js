import { getStageConfig } from 'helpers/applyGameConfiguration.js';
import { states } from 'variables/constants.js';

export function getCpuProfileByStage(){
  const stage = getStageConfig(states.roundIndex);
  const profiles = {
    easy: { memorySlots: 3, recallChance: 0.35, forgetOnMiss: 0.5, thinkMs: 450 },
    intermediate: { memorySlots: 6, recallChance: 0.65, forgetOnMiss: 0.25, thinkMs: 400 },
    hard: { memorySlots: 10, recallChance: 0.85, forgetOnMiss: 0.15, thinkMs: 350 },
    superHard: { memorySlots: 14, recallChance: 0.95, forgetOnMiss: 0.15, thinkMs: 300 }
  }

  return profiles[stage.difficulty] ?? profiles.easy;
}