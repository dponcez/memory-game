import { getStageConfig } from "helpers/applyGameConfiguration.js";
import { getLevelIcons } from './getLevelIcons.js';
import { updatePairProgress } from './updateProgress.js';
import { createGameBoard } from './createGameBoard.js';
import { scrumbleCards } from './scrumbleCards.js';
import { states } from 'variables/constants.js';

export function buildCurrentLevel(){
  const stage = getStageConfig(states.roundIndex);
  const levelIcons = getLevelIcons(states.masterIcons, stage.pairCount);
  const duplicatedIcons = [...levelIcons, ...levelIcons];
  const cards = scrumbleCards(duplicatedIcons);

  updatePairProgress(stage.pairCount);
  createGameBoard(cards);
}