import { states } from 'variables/constants.js';
import { getHTMLRefs } from '../variables/globals.js';
import { getGridDemensions } from './getGridDimensions.js';
import { selectorAll, handler } from '_fns/custom_functions.js';
import { handleFlipCards } from 'handlers/cardEvents.js';
import { debounce } from 'utils/debounce.js';
import { clearCPUAction } from '../game-session/updateGameStates.js';

export function createGameBoard(cards){
  states.cpuMemory = [];
  states.matchGeneration++;

  clearCPUAction();
  
  const { grid } = getHTMLRefs();

  if(states.inactiveTable) return;

  if(!Array.isArray(cards)){
    throw new Error('The game cards must be an array')
  }

  grid.innerHTML = '';
  states.shuffled_cards = cards.slice();

  const { columns } = getGridDemensions(cards.length);
  grid.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
  const cardClass = columns >= 5 ? 'card--compact' : '';

  states.shuffled_cards.forEach((card, index) => {
    grid.innerHTML += `
      <div class="card ${cardClass}" data-card="${card}" data-index="${index}">
        <div class="front">
          <span>?</span>
        </div>
        <div class="back">
          <span>${card}</span>
        </div>
      </div>
    `;
  });

  const cards_index = selectorAll('[data-index]');
  cards_index.forEach(card => {
    handler(card, 'click', debounce(handleFlipCards, 300, true))
  });

  return cards;
}