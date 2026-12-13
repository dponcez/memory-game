import { DIFFICULTIES, DIFFICULTY_ORDER, STAGE_PATTERN } from "./gameConfiguration.js";
import { states } from 'variables/constants.js';

export function getScheduledDifficulty(roundIndex){
  const cycleLength = STAGE_PATTERN.reduce(
    (total, stage) => total + stage.rounds, 0
  );

  let position = roundIndex % cycleLength;

  for(const stage of STAGE_PATTERN){
    if(position < stage.rounds) return stage.difficulty;
    position -= stage.rounds;
  }

  throw new Error('Cannot determine the difficulty of the round')
}

export function updateDifficultyAdaption(pairCount){
  const mistakeRate = states.roundMistakes / pairCount;

  states.hardRounds = mistakeRate > 0.65 ? states.hardRounds + 1 : 0;
  states.easyRounds = mistakeRate < 0.2 ? states.easyRounds + 1 : 0;

  if(states.hardRounds >= 2){
    states.difficultyOffset = Math.max(-1, states.difficultyOffset - 1);
    states.hardRounds = 0;
    states.easyRounds = 0;
  }else if(states.easyRounds >= 2){
    states.difficultyOffset = Math.min(1, states.difficultyOffset + 1);
    states.hardRounds = 0;
    states.easyRounds = 0;
  }

  states.roundMistakes = 0;
}

export function getStageConfig(roundIndex){
  const baseDifficutly = getScheduledDifficulty(roundIndex);
  const baseIndex = DIFFICULTY_ORDER.indexOf(baseDifficutly);
  const adjustedIndex = Math.max(
    0,
    Math.min(DIFFICULTY_ORDER.length - 1, baseIndex + states.difficultyOffset)
  );
  const difficulty = DIFFICULTY_ORDER[adjustedIndex];
  return { ...DIFFICULTIES[difficulty], difficulty }
}