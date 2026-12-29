import { states } from "variables/constants.js";
import { getHTMLRefs } from "variables/globals.js";
import {
  incrementTimer,
  initializeState
} from "ui/gameHUDController.js";
import { clearCPUAction, clearPendingCards } from "../game-session/updateGameStates.js";
import { sessionManager } from '../game-session/sessionManager.js';
import { scheduleCpuTurn } from '../game-session/scheduleCpuTurn.js';

export function handlePauseGame(event){
  event.preventDefault();

  const { pauseBtn } = getHTMLRefs();

  if(states.isDisabled) return;
  if(states.isPlaying){
    pauseBtn.textContent = 'play';
    states.isPlaying = false;

    initializeState();
    sessionManager.pause();
    clearCPUAction();
    clearPendingCards();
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
  if(
    !modalOverlay ||
    (event.currentTarget === modalOverlay &&
      event.target !== modalOverlay)
  ) return;

  modalOverlay.classList.remove('is-open');
  modalOverlay.setAttribute('aria-hidden', 'true');
  modalBtn?.focus();

  incrementTimer();
  sessionManager.resume();
}
