import { createGameSessionManager } from "./gameManager.js";
import { 
  clearCPUAction, 
  clearPendingCards 
} from './updateGameStates.js';
import { scheduleCpuTurn } from './scheduleCpuTurn.js';
import { getHTMLRefs } from 'variables/globals.js';
import { updateTurnDisplay } from 'ui/updateTurnDisplay.js';

export const sessionManager = createGameSessionManager({
  onChangeTurn: ({ actualTurn }) => {
    updateTurnDisplay(actualTurn);
    clearCPUAction();

    if(actualTurn === 'cpu') scheduleCpuTurn();
  },
  onTickTurn: ({ actualTurn, remainingTime }) => {
    updateTurnDisplay(actualTurn);
    
    const { turnTimer } = getHTMLRefs();
    if(turnTimer) turnTimer.textContent = remainingTime;
  },
  onEndTimeTurn: () => {
    clearCPUAction();
    clearPendingCards();
  }
});

const savedTurnState = sessionManager.getStates();
updateTurnDisplay(savedTurnState.actualTurn);

const { turnTimer } = getHTMLRefs();
if(turnTimer) turnTimer.textContent = savedTurnState.remainingTime;