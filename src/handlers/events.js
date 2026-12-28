import { states } from "variables/constants.js";
import { getHTMLRefs } from "variables/globals.js";
import { handler, log } from '_fns/custom_functions.js';
import {
  incrementMovements,
  incrementScore,
  decrementScore,
  incrementTimer, 
  initializeState 
} from "ui/gameHUDController.js";
import { stopGame } from "ui/stopGame.js";
import { buildCurrentLevel } from 'modules/buildCurrentLevel.js';
import { getStageConfig } from "helpers/applyGameConfiguration.js";
import { clearCPUAction, clearPendingCards } from "../game-session/updateGameStates.js";
import { sessionManager } from '../game-session/sessionManager.js';
import { startSessionRound } from "../game-session/updateGameStates.js";
import { MATCH_STORE_KEY } from 'hooks/storage.js';
import { resetMemoryStates } from 'ui/resetMemoryStates.js';
import { scheduleCpuTurn } from '../game-session/scheduleCpuTurn.js';
import { rememberCardsForCpu } from "../game-session/rememberCardsForCpu.js";

export function handleFlipCards(event){
  event.preventDefault();

  const { restartGameBtn, howToPlay } = getHTMLRefs();
  restartGameBtn.style.display = "block";

  setTimeout(() => {
    howToPlay.style.opacity = '0';
    howToPlay.style.pointerEvents = 'none';
  }, states.timeout);

  const target = event.currentTarget;
  const playerId = event.playerId || "human";

  if(!target || !sessionManager.isActive()) return "Any card were found";

  try{
    if(
      states.isDisabled ||
      playerId !== sessionManager.getStates().actualTurn ||
      target.classList.contains("active") ||
      target.classList.contains("matched")
    ) return;

    target.classList.add("active");
    states.cards.push(target);
    rememberCardsForCpu(target);

    if(states.cards.length === 2){
      states.isDisabled = true;
      sessionManager.pauseTurn();

      const [card_1, card_2] = states.cards;
      const value_1 = card_1.dataset.card;
      const value_2 = card_2.dataset.card;

      incrementMovements();

      if(value_1 === value_2){
        card_1.classList.add("matched");
        card_2.classList.add("matched");

        states.cpuMemory = states.cpuMemory.filter(
          entry => entry.index !== card_1.dataset.index && 
          entry.index !== card_2.dataset.index
        );

        states.isDisabled = false;
        states.cards = [];

        states.playerProgress[playerId].matches += 1;

        sessionManager.resolveAttempts({ isActive: true, playerId });
        incrementScore();
        stopGame();

        if(playerId === 'cpu' && sessionManager.isCpuTurn()){
          scheduleCpuTurn();
        }
      }else{
        states.pairTimeout = setTimeout(() => {
          card_1.classList.remove("active");
          card_2.classList.remove("active");

          states.isDisabled = false;
          states.cards = [];

          states.roundMistakes++;
          decrementScore();
          sessionManager.resolveAttempts({ isActive: false, playerId });

          states.pairTimeout = null;
        }, states.timeout);
      }
    }
  }catch(error){
    log(`Cannot found any resources: ${error.message}`);
  }
}

export function handleStartGame(event){
  event.preventDefault();

  const { screen, grid } = getHTMLRefs();
  if(!screen || !grid) return;

  screen.inert = true;
  screen.classList.add('is--leaving');

  requestAnimationFrame(() => {
    grid.classList.add('is--visible')
  });

  let finished = false;

  const finishExit = () => {
    if(finished) return;
    finished = true;

    screen.hidden = true;
    screen.classList.remove('is--leaving');
  }

  handler(screen, 'transitionend', (event) => {
    if(event.target === screen && event.propertyName === 'opacity'){
      finishExit();
    }
  },{ once: true });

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
    states.pairTimeout = null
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

  handleRestartGame(event)
}

export function handlePauseGame(event){
  event.preventDefault();

  const { pauseBtn } = getHTMLRefs();

  if(states.isDisabled) return;
  if(states.isPlaying){
    pauseBtn.textContent ='play';
    states.isPlaying = false;

    initializeState();
    sessionManager.pause();
    clearCPUAction();
    clearPendingCards()
  }else{
    pauseBtn.textContent = 'pause';
    states.isPlaying = true;

    incrementTimer();
    sessionManager.resume();

    if(sessionManager.isCpuTurn()) scheduleCpuTurn();
  }
}

export function handleOpenMenu(event){
  event.preventDefault();

  const { toggleBtn } = getHTMLRefs();
  if(!states.isOpen){
    toggleBtn.classList.add('open');
    states.isOpen = true;

    initializeState();
    sessionManager.pause();

    clearCPUAction();
    clearPendingCards();
  }else{
    toggleBtn.classList.remove('open');
    states.isOpen = false;

    incrementTimer();
    sessionManager.resume();
  }
}

export function handleOpenExitModal(event){
  event.preventDefault();

  const { modalOverlay, cancelModalBtn } = getHTMLRefs();
  if(!modalOverlay) return;

  modalOverlay.classList.add('is-open');
  modalOverlay.setAttribute('aria-hidden', 'false');
  cancelModalBtn?.focus();

  initializeState();
  sessionManager.pause();

  clearCPUAction();
  clearPendingCards();
}

export function handleCloseExitModal(event){
  event.preventDefault();

  const { modalBtn, modalOverlay } = getHTMLRefs();
  if(!modalOverlay || 
    (event.currentTarget === modalOverlay && 
    event.target !== modalOverlay)
  ) return;

  modalOverlay.classList.remove('is-open');
  modalOverlay.setAttribute('aria-hidden', 'true');
  modalBtn?.focus();

  incrementTimer();
  sessionManager.resume();
}

const removeGameResult = (item) => {
  const removed = localStorage.removeItem(item.progress);
  return removed;
}

function showSplashScreen(){
  initializeState();

  const { screen, grid } = getHTMLRefs();

  grid.classList.remove('is--visible');
  screen.hidden = false;
  screen.inert = false;
  screen.classList.add('is--leaving');

  requestAnimationFrame(() => {
    screen.classList.remove('is--leaving');
  })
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