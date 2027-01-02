import { selector, selectorAll } from '_fns/custom_functions.js';
import { darkMode } from 'hooks/theme.js';

export function loadDarkMode(){
  const elements = {
    body: selector('body'),
    toggle: selector('[data-dark-mode]'),
    gameStats: selectorAll('[data-game-stats]'),
    pairs: selectorAll('.pairs'),
    playerInfo: selectorAll('.info'),
    btnBgColor: selectorAll('.btn-bg-clr'),
    gameBoard: selector('.game--board'),
    playerActions: selector('.player--actions'),
    players: selectorAll('.player')
  }

  darkMode(elements, 'dark', 'active')
}