import { getStageConfig } from "../helpers/applyGameConfiguration.js";
import { getLevelIcons } from './getLevelIcons.js';
import { updatePairProgress } from './updateProgress.js';
import { createGameBoard } from './createGameBoard.js';
import { shuffledCards } from './scrumbleCards.js';

export function buildCurrentLevel(){
  const stage = getStageConfig(roundIndex);
  const levelIcons = getLevelIcons(loasMasterIcons, stage.pairCount);
  const duplicatedIcons = [...levelIcons, ...levelIcons];
  const cards = shuffledCards(duplicatedIcons);

  updatePairProgress(stage.pairCount);
  createGameBoard(cards);
}