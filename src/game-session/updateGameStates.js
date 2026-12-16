import { getHTMLRefs } from "variables/globals.js";
import { states } from 'variables/constants.js';
import { sessionManager } from "./sessionManager.js";
import { scheduleCpuTurn } from "./scheduleCpuTurn.js";

export function updateTurnDisplay(actualTurn){
  const { actualPlayer } = getHTMLRefs();

  if(!actualPlayer) return;
  turnPlayer.textContent = actualTurn === 'human' ?
    "Your turn" :
    "Computer's turn";
}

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