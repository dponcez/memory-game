import { selector, selectorAll } from "../_fns/custom_functions.js";

export const getHTMLRefs = () => ({
    container: selector('.container'),
    grid: selector("[data-grid]"),
    score_text: selector("[data-score]"),
    moves_text: selector("[data-moves]"),
    timer_text: selector("[data-timer]"),
    restartGameBtn: selector("[data-restart-game]"),
    victoryModal: selector("[data-victory-modal]"),
    resetGameBtn: selector("[data-reset-game]"),
    startGameBtn: selector("[data-start-game]"),
    currentStats: selectorAll("[data-current-stats]"),
    bestStats: selectorAll("[data-best-stats]"),
    screen: selector("[data-screen]"),
    pairsFound: selector('[data-pairs]'),
    progressTrack: selector('[data-progress-track]'),
    pauseBtn: selector('[data-pause]'),
    playerName: selector('[data-player-name]'),
    playerLevel: selector('[data-player-level]'),
    turnPlayer: selector('[data-turn-player]'),
    turnTimer: selector('[data-turn-timer]'),
    howToPlay: selector('[data-info]'),
    toggleBtn: selector('[data-toggle]'),
    modalBtn: selector('[data-modal-btn]'),
    modalOverlay: selector('[data-modal-overlay]'),
    cancelModalBtn: selector('[data-cancel-btn]'),
    confirmExitBtn: selector('[data-confirm-btn]')
  });
