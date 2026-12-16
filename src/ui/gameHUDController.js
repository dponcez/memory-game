import { states } from 'variables/constants.js';
import { getHTMLRefs } from '../variables/globals.js';
import { buildCurrentLevel } from 'modules/buildCurrentLevel.js';

const { score_text, moves_text, timer_text } = getHTMLRefs();

export function initializeState() {
  clearInterval(states.interval);
  states.interval = null;
}

export function incrementTimer() {
  if (states.interval) return;

  states.interval = setInterval(() => {
    states.elapsedTime++;
    updateElapsedTime(states.elapsedTime);
  }, states.timeout);
}

export function incrementScore() {
  states.score += 10;
  updateScore(states.score);
}

export function decrementScore() {
  states.score = Math.max(0, states.score - 3);
  updateScore(states.score);
}

export function incrementMovements() {
  states.movements++;
  updateMovements(states.movements);
}

// update HUD funcionality
export function updateScore(score) {
  if (score_text) {
    score_text.textContent = score;
  }
}

export function updateMovements(moves) {
  if (moves_text) {
    moves_text.textContent = moves;
  }
}

export function updateElapsedTime(timer) {
  if (timer_text) {
    timer_text.textContent = formatTime(timer);
  }
}

export function initNextLevel(){
  states.foundCard = 0;
  states.cards = [];
  states.shuffled_cards = [];
  states.inactiveTable = false;
  states.isDisabled = false;

  buildCurrentLevel();
}