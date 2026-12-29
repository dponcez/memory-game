import { getHTMLRefs } from 'variables/globals.js';
import { getStageConfig } from 'helpers/applyGameConfiguration.js';
import { states } from 'variables/constants.js';

export function updateTurnDisplay(actualTurn){
  const { 
    grid, 
    playerTurn, 
    playerLevel, 
    playerName, 
    playerScore
  } = getHTMLRefs();

  const isCpu = actualTurn === 'cpu';

  playerScore.forEach(score => {
    const player = score.dataset.playerScore;
    const progress = states.playerProgress[player];

    if(progress){
      score.textContent = `${progress.points}pts`
    }
  });

  playerName.forEach(name => {
    const player = name.dataset.playerName;

    if(player === isCpu){
      name.textContent = isCpu ? 'cpu' : 'jhon doe'
    }
  });

  playerLevel.forEach(level => {
    const player = level.dataset.playerLevel;
    const progress = states.playerProgress[player];
    const stage = getStageConfig(states.roundIndex);

    if(progress){
      level.textContent = `level ${progress.level} - ${stage.name}`
    }
  });

  playerTurn.forEach(turn => {
    const isCurrentTurn = turn.dataset.playerTurn === actualTurn;
    
    if(isCurrentTurn && turn.classList.contains('hidden')){
      turn.classList.remove('hidden')
    }else{
      turn.classList.add('hidden')
    }

    if(!isCurrentTurn && turn.classList.contains('hidden')){
      turn.classList.add('hidden')
    }else{
      turn.classList.remove('hidden')
    }
  });

  if(grid){
    grid.inert = isCpu;
    grid.classList.toggle('is-cpu-turn', isCpu);
  }
}