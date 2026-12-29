import { states } from "variables/constants.js";
import { getHTMLRefs } from "variables/globals.js";
import { handler } from '_fns/custom_functions.js';
import {
  incrementTimer,
  initializeState
} from "ui/gameHUDController.js";
import { buildCurrentLevel } from 'modules/buildCurrentLevel.js';
import { getStageConfig } from "helpers/applyGameConfiguration.js";
import { clearCPUAction } from "../game-session/updateGameStates.js";
import { sessionManager } from '../game-session/sessionManager.js';
import { startSessionRound } from "../game-session/updateGameStates.js";
import { MATCH_STORE_KEY } from 'hooks/storage.js';
import { resetMemoryStates } from 'ui/resetMemoryStates.js';

export function handleStartGame(event){
  event.preventDefault();

  const { screen, grid } = getHTMLRefs();
  if(!screen || !grid) return;

  screen.inert = true;
  screen.classList.add('is--leaving');

  requestAnimationFrame(() => {
    grid.classList.add('is--visible');
  });

  let finished = false;

  const finishExit = () => {
    if(finished) return;
    finished = true;

    screen.hidden = true;
    screen.classList.remove('is--leaving');
  };

  handler(screen, 'transitionend', (event) => {
    if(event.target === screen && event.propertyName === 'opacity'){
      finishExit();
    }
  }, { once: true });

  setTimeout(() => {
    finishExit();
  }, 350);

  incrementTimer();

  states.isPlaying = true;
  startSessionRound(getStageConfig(states.roundIndex).pairCount);
}

export function handleRestartGame(event){
  event.preventDefault();
  clearCPUAction();

  if(states.pairTimeout !== null){
    clearTimeout(states.pairTimeout);
    states.pairTimeout = null;
  }

  sessionManager.reset();
  incrementTimer();

  resetMemoryStates();

  buildCurrentLevel();
  startSessionRound(getStageConfig(states.roundIndex).pairCount);
}

export function handleResetGame(event){
  event.preventDefault();

  const { victoryModal } = getHTMLRefs();

  if(victoryModal && typeof victoryModal.close === 'function'){
    victoryModal.close();
    victoryModal.classList.remove('show');
  }

  handleRestartGame(event);
}

const removeGameResult = (item) => {
  const removed = localStorage.removeItem(item.progress);
  return removed;
};

function showSplashScreen(){
  initializeState();

  const { screen, grid } = getHTMLRefs();

  grid.classList.remove('is--visible');
  screen.hidden = false;
  screen.inert = false;
  screen.classList.add('is--leaving');

  requestAnimationFrame(() => {
    screen.classList.remove('is--leaving');
  });
}

export function handleConfirmModal(event){
  resetMemoryStates();
  event.preventDefault();

  const { modalOverlay, confirmExitBtn } = getHTMLRefs();
  if(!modalOverlay) return;

  modalOverlay.classList.remove('is-open');
  modalOverlay.setAttribute('aria-hidden', 'false');
  confirmExitBtn?.focus();

  showSplashScreen();

  sessionManager.reset();
  removeGameResult(MATCH_STORE_KEY);

  buildCurrentLevel();
}
