import { getHTMLRefs } from "variables/globals.js";
import { getBestResult } from 'hooks/storage.js';
import { initializeState } from "./gameHUDController.js";
import { showSavedResults } from './showSavedResults.js';
import { saveResult, getBestResult } from "hooks/storage.js";

export function showVictoryModal(){
  const { victoryModal } = getHTMLRefs();

  if(victoryModal && typeof victoryModal.showModal === "function") {
    victoryModal.showModal();
    victoryModal.classList.add("show");
  }

  const currentResult = {
    score: score,
    movements: movements,
    elapsedTime: formatTime(elapsedTime),
  };

  saveResult(currentResult);
  const bestResult = getBestResult();

  showSavedResults(currentResult, bestResult);
  appointmentManager.stop();
  localStorage.removeItem(MATCH_STORAGE_KEY);
  initializeState();
}