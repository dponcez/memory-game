import { createGameSessionManager } from "./gameManager";
import { getHTMLRefs } from 'variables/globals.js';

const { turnTimer } = getHTMLRefs();

export const sessionManager = createGameSessionManager({
  onChangeTurn: ({ actualTurn }) => {
    updateTurnDisplay(actualTurn);
    clearCPUAction();

    if(actualTurn === 'cpu') scheduleCPUTurn();
  },
  onTickTurn: ({ actualTurn, remainingTime }) => {
    updateTurnDisplay(actualTurn);

    if(turnTimer) turnTimer.textContent = remainingTime;
  },
  onEndTimeTurn: () => {
    clearCPUAction();
    clearPendingCards();
  }
});

const savedTurnState = sessionManager.getStates();
updateTurnDisplay(savedTurnState.actualTurn);

if(turnTimer) turnTimer.textContent = savedTurnState.remainingTime;