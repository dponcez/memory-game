import { states } from 'variables/constants.js';
import { getHTMLRefs } from 'variables/globals.js';

export function resetMemoryStates(){
  const {
    grid,
    score_text,
    moves_text,
    timer_text,
    pauseBtn,
    howToPlay
  } = getHTMLRefs();

  states.isPlaying = true;
  pauseBtn.textContent = 'pause';

  grid.innerHTML = '';

  states.roundIndex = 0;
  states.foundCards = 0;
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

  howToPlay.style.opacity = '1';
  howToPlay.style.pointerEvents = 'none';

  states.playerProgress = {
    human: { level: 1, points: 0, matches: 0 },
    cpu: { level: 1, points: 0, matches: 0 }
  }
}