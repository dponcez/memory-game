import { states } from 'variables/constants.js';
import { getHTMLRefs } from 'variables/globals.js';
import { sessionManager } from "./sessionManager.js";
import { handleFlipCards } from "handlers/cardEvents.js";
import { clearCPUAction } from './updateGameStates.js';
import { pickCpuCards } from './pickCpuCards.js';
import { getCpuProfileByStage } from './cpuProfileStage.js';

export function scheduleCpuTurn(){
  clearCPUAction();

  const { grid } = getHTMLRefs();

  if(!sessionManager.isCpuTurn() || states.isDisabled) return;

  const availableCards = [...grid.querySelectorAll('.card:not(.matched)')].filter(
    card => !card.classList.contains('active')
  );

  if(availableCards.length < 2) return;

  const firstIndex = Math.floor(Math.random() * availableCards.length);
  const firstCard = availableCards[firstIndex];
  availableCards.splice(firstIndex, 1);
  const secondCard = availableCards[Math.floor(Math.random() * availableCards.length)];

  const [first, second] = pickCpuCards();
  if(!first || !second) return;

  const turnGeneration = states.matchGeneration;
  const { thinkMs } = getCpuProfileByStage();

  states.cpuTimeout = setTimeout(() => {
    states.cpuTimeout = null;
    if(turnGeneration !== states.matchGeneration || !sessionManager.isCpuTurn() || states.isDisabled) return;

    handleFlipCards({ preventDefault(){}, currentTarget: firstCard, playerId: 'cpu'});

    states.cpuTimeout = setTimeout(() => {
      states.cpuTimeout = null;
      if(turnGeneration !== states.matchGeneration || !sessionManager.isCpuTurn()) return;

      handleFlipCards({ preventDefault(){}, currentTarget: secondCard, playerId: 'cpu'});
      states.cpuTimeout = null;
    }, Math.min(400, Math.floor(thinkMs * 0.8)));
  }, thinkMs)
}