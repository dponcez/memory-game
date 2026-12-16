import { states } from "variables/constants.js";
import { getHTMLRefs } from "variables/globals.js";
import {
  incrementMovements,
  incrementScore,
  decrementScore,
} from "ui/gameHUDController.js";
import { stopGame } from "ui/stopGame.js";
import { 
  incrementTimer, 
  incrementScore, 
  decrementScore, 
  initializeState 
} from "ui/gameHUDController.js";
import { buildCurrentLevel } from 'modules/buildCurrentLevel.js';
import { getStageConfig } from "helpers/applyGameConfiguration.js";
import { clearCPUAction, clearPendingCards } from "../game-session/updateGameStates.js";
import { sessionManager } from '../game-session/sessionManager.js';
import { startSessionRound } from "../game-session/updateGameStates.js";
import { stopGame } from 'ui/stopGame.js';

const { 
  restartGameBtn, 
  toggleBtn, 
  pauseBtn,
  grid,
  score_text,
  moves_text,
  timer_text,
  howToPlay,
  screen
} = getHTMLRefs();

export function handleFlipCards(event) {
  event.preventDefault();
  restartGameBtn.style.display = "block";

  const target = event.currentTarget;
  const playerId = event.playerId || "human";

  if (!target || !sessionManager.isActive()) return "Any card were found";

  try {
    if (
      states.isDisabled ||
      playerId !== sessionManager.getStates().actualTurn ||
      target.classList.contains("active") ||
      target.classList.contains("matched")
    )
      return;

    target.classList.add("active");
    states.cards.push(target);

    if (states.cards.length === 2) {
      states.isDisabled = true;
      sessionManager.pauseTurn();

      const [card_1, card_2] = states.cards;
      const value_1 = card_1.dataset.card;
      const value_2 = card_2.dataset.card;

      incrementMovements();

      if (value_1 === value_2) {
        card_1.classList.add("matched");
        card_2.classList.add("matched");

        states.isDisabled = false;
        states.cards = [];

        sessionManager.resolveAttempts({ isActive: true, playerId });
        incrementScore();
        stopGame();
      } else {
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
  } catch (error) {
    log(`Cannot found any resources: ${error.message}`);
  }
}

export function handleStartGame(event){
  event.preventDefault();

  screen.remove();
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

  states.isPlaying = true;
  pauseBtn.textContent = 'pause';

  grid.innerHTML = '';

  states.roundIndex = 0;
  states.foundCard = 0;
  states.elapsedTime = 0;
  states.score = 0;
  states.movements = 0;
  states.roundMistakes = 0;
  states.hardRounds = 0;
  states.easyRounds = 0;
  states.difficultyOffset = 0;
  states.shuffled_cards = [];
  states.inactiveTable = false;

  states.cards = [];
  states.isDisabled = false;

  score_text.textContent = '0';
  moves_text.textContent = '0';
  timer_text.textContent = '00:00';
  howToPlay.style.display = 'block';

  buildCurrentLevel();
  startSessionRound(getStageConfig(states.roundIndex).pairCount);
}

export function handleResetGame(event){
  event.preventDefault();

  if(victoryModal && typeof victoryModal.close === 'function'){
    victoryModal.close();
    victoryModal.classList.remove('show');
  }

  handleRestartGame(event)
}

export function handlePauseGame(event){
  event.preventDefault();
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

  if(!states.isOpen){
    toggleBtn.classList.add('open');
    states.isOpen = true;
  }else{
    toggleBtn.classList.remove('open');
    states.isOpen = false;
  }
}