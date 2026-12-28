import { states } from 'variables/constants.js';
import { getHTMLRefs } from 'variables/globals.js';
import { getStageConfig } from 'helpers/applyGameConfiguration.js';
import { updatePairProgress } from 'modules/updateProgress.js';
import { updateDifficultyAdaption } from 'helpers/applyGameConfiguration.js';
import { lanchConfetti } from 'utils/confetti.js';
import { showVictoryModal } from 'ui/victoryModal.js';
import { startSessionRound } from '../game-session/updateGameStates.js';
import { sessionManager } from '../game-session/sessionManager.js';
import { initNextLevel } from './gameHUDController.js';
import { updateTurnDisplay } from 'ui/updateTurnDisplay.js';

export function stopGame(){
  const currentStage = getStageConfig(states.roundIndex);
  states.foundCards++;

  updatePairProgress(currentStage.pairCount);

  if(states.foundCards !== currentStage.pairCount) return;

  const humanMatches = states.playerProgress.human.matches;
  const cpuMatches = states.playerProgress.cpu.matches;
  
  const winner = 
    humanMatches > cpuMatches ? 'human' :
    cpuMatches > humanMatches ?  'cpu' : null;

  if(winner){
    states.playerProgress[winner].level += 1;
    states.playerProgress[winner].points += 1;
  }

  states.playerProgress.human.matches = 0;
  states.playerProgress.cpu.matches = 0;

  updateTurnDisplay(sessionManager.getStates().actualTurn);

  sessionManager.pauseTurn();
  updateDifficultyAdaption(currentStage.pairCount);
  lanchConfetti();

  if(states.roundIndex + 1 >= states.MAX_ROUNDS){
    showVictoryModal();
    return
  }

  const nextRoundIndex = states.roundIndex + 1;
  const nextStage = getStageConfig(nextRoundIndex);

  const { grid } = getHTMLRefs();
  grid.innerHTML = `
    <div class="game--banner">
      <h2 class="title">¡Round ${states.roundIndex + 1} complete!</h2>
      <p class="info">Next level: ${nextStage.name} - ${nextStage.pairCount} pairs</p>
    </div>
  `;

  setTimeout(() => {
    states.roundIndex = nextRoundIndex;
    initNextLevel();
    startSessionRound(nextStage.pairCount);
  }, 3000);
}