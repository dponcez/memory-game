import { states } from "variables/constants.js";
import { getHTMLRefs } from "variables/globals.js";
import { log } from '_fns/custom_functions.js';
import {
  incrementMovements,
  incrementScore,
  decrementScore
} from "ui/gameHUDController.js";
import { stopGame } from "ui/stopGame.js";
import { sessionManager } from '../game-session/sessionManager.js';
import { scheduleCpuTurn } from '../game-session/scheduleCpuTurn.js';
import { rememberCardsForCpu } from "../game-session/rememberCardsForCpu.js";
import { resolveCardPair } from "../game-session/cardPairRules.js";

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
      const { isMatch, cpuMemory } = resolveCardPair(
        {
          value: card_1.dataset.card,
          index: card_1.dataset.index
        },
        {
          value: card_2.dataset.card,
          index: card_2.dataset.index
        },
        states.cpuMemory
      );

      incrementMovements();

      if(isMatch){
        card_1.classList.add("matched");
        card_2.classList.add("matched");
        states.cpuMemory = cpuMemory;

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
