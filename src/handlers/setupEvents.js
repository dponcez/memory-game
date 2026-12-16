import { getHTMLRefs } from 'variables/globals.js';
import { handler } from '_fns/custom_functions.js';
import { debounce } from 'utils/debounce.js';
import { handleOpenMenu, handlePauseGame, handleResetGame, handleRestartGame, handleStartGame } from './events.js';

export function setupEvents(){
  const { 
    startGameBtn, 
    restartGameBtn, 
    resetGameBtn, 
    pauseBtn, 
    toggleBtn 
  } = getHTMLRefs();
  
  handler(startGameBtn, 'click', handleStartGame);
  handler(restartGameBtn, 'click', debounce(handleRestartGame, 300, true));
  handler(resetGameBtn, 'click', debounce(handleResetGame, 300, true));
  handler(pauseBtn, 'click', debounce(handlePauseGame, 300, true));
  handler(toggleBtn, 'click', debounce(handleOpenMenu, 300, true));
}