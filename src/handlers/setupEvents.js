import { getHTMLRefs } from 'variables/globals.js';
import { handler } from '_fns/custom_functions.js';
import { debounce } from 'utils/debounce.js';
import {
  handleCloseExitModal,
  handleOpenExitModal,
  handlePauseGame
} from './sessionControlEvents.js';
import {
  handleResetGame,
  handleRestartGame,
  handleStartGame,
  handleConfirmModal
} from './gameLifecycleEvents.js';
import { loadDarkMode } from './darkModeEvents.js';

export function setupEvents(){
  const { 
    startGameBtn, 
    restartGameBtn, 
    resetGameBtn, 
    pauseBtn, 
    darkModeBtn,
    modalBtn,
    confirmExitBtn,
    cancelModalBtn
  } = getHTMLRefs();
  
  handler(startGameBtn, 'click', handleStartGame);
  handler(restartGameBtn, 'click', handleRestartGame);
  handler(resetGameBtn, 'click', handleResetGame);
  handler(pauseBtn, 'click', debounce(handlePauseGame, 300, true));
  handler(darkModeBtn, 'click', debounce(loadDarkMode, 300, true));
  handler(modalBtn, 'click', handleOpenExitModal);
  handler(confirmExitBtn, 'click', handleConfirmModal);
  handler(cancelModalBtn, 'click', handleCloseExitModal);
}