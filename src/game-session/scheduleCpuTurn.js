import { states } from 'variables/constants.js';
import { getHTMLRefs } from 'variables/globals.js';
import { sessionManager } from "./sessionManager.js";
import { handleFlipCards } from "handlers/events.js";

export function scheduleCpuTurn(){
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

  states.cpuTimeout = setTimeout(() => {
    if(!sessionManager.isCpuTurn()) return;

    handleFlipCards({ preventDefault(){}, currentTarget: firstCard, playerId: 'cpu'});

    states.cpuTimeout = setTimeout(() => {
      if(!sessionManager.isCpuTurn()) return;

      handleFlipCards({ preventDefault(){}, currentTarget: secondCard, playerId: 'cpu'});
      states.cpuTimeout = null;
    }, 400)
  }, 400)
}