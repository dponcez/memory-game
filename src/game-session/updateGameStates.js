import { states } from 'variables/constants.js';
import { sessionManager } from "./sessionManager.js";
import { scheduleCpuTurn } from "./scheduleCpuTurn.js";
import { updateTurnDisplay } from 'ui/updateTurnDisplay.js';

export function clearCPUAction(){
  if(states.cpuTimeout !== null){
    clearTimeout(states.cpuTimeout);
    states.cpuTimeout = null;
  }
}

export function clearPendingCards(){
  states.cards.forEach(card => card.classList.remove('active'));
  states.cards = [];
  states.sDisabled = false;
}

export function startSessionRound(pairCount){
  sessionManager.startRound(pairCount);
  updateTurnDisplay(sessionManager.getStates().actualTurn);

  clearCPUAction();
  if(sessionManager.isCpuTurn()) scheduleCpuTurn();
}