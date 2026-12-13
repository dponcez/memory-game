import { getHTMLRefs } from 'variables/globals.js';

export const template = () => {
  const { container } = getHTMLRefs();

  container.innerHTML = `
    <div class="player--container">
      <div class="player--avatar">
        <img src="./src/assets/images/avatar.png" alt="" class="avatar">
        <div class="player--info">
          <strong class="player--name" data-player-name>john doe</strong>
          <p class="player--level info" data-player-level>level 0 - novice</p>
        </div>
      </div>
      <p class="info">find you focus. Match every pair</p>
      <!-- Turn indicator and countdown for the human-versus-CPU exchange. -->
      <p class="info" data-turn-player>Your turn</p>
      <p class="info">turn time: <strong data-turn-timer>10</strong>s</p>
      <button class="btn pause" data-pause>pause</button>
    </div>
    <header class="header">
      <h1 class="heading">memory<span>game</span></h1>
      <div class="toggle--container">
        <button class="toggle" data-toggle>
          <span class="bar start"></span>
          <span class="bar half"></span>
          <span class="bar end"></span>
        </button>
      </div>
    </header>
    <main class="game--container">
      <div class="hud--actions">
        <div class="hud">
          <div class="game--stats score--container">
            <p class="info" id="score-txt">score</p>
            <strong class="score" data-score>0</strong>
          </div>
          <div class="game--stats moves--container">
            <p class="info" id="moves-txt">movements</p>
            <strong class="moves" data-moves>0</strong>
          </div>
          <div class="game--stats timer--container">
            <p class="info" id="timer-txt">timer</p>
            <strong class="timer" data-timer>00:00</strong>
          </div>
        </div>
        <div class="pair--progress">
          <div class="pairs--container">
            <p class="pairs--found">pair found</p>
            <p class="pairs" data-pairs>0 / 6 . 0%</p>
          </div>
          <div class="progress--track" data-progress-track></div>
        </div>
      </div>
      <div class="game--board">
        <div class="grid" data-grid></div>
      </div>
      <div class="how--play">
        <p class="info" data-info>tap two cards to find a matching pairs.</p>
      </div>
      <div class="game--actions">
        <button class="btn settings--btn"><i class="fa-solid fa-gear"></i><span>settings</span></button>
        <button class="btn restart--game__btn" data-restart-game><i class="fa-solid fa-rotate-left"></i>restart
          game</button>
        <button class="btn stats--btn"><i class="fa-solid fa-chart-simple"></i><span>stats</span></button>
      </div>
    </main>
    <dialog class="victory--modal" data-victory-modal>
      <h2 class="title">Congratulations!</h2>
      <p class="info">You completed all levels.</p>
      <div class="result--grid">
        <div class="current--stats stats">
          <h3 class="title">current match</h3>
          <div class="stats--container">
            <p class="info">
              score: <strong data-current-stats="score">0</strong></p>
          </div>
          <div class="stats--container">
            <p class="info">
              movements: <strong data-current-stats="moves">0</strong></p>
          </div>
          <div class="stats--container">
            <p class="info">
              time: <strong data-current-stats="timer">00:00</strong></p>
          </div>
        </div>
        <div class="best--stats stats">
          <h3 class="title">personal best</h3>
          <div class="stats--container">
            <p class="info">
              score: <strong data-best-stats="score">0</strong></p>
          </div>
          <div class="stats--container">
            <p class="info">
              movements: <strong data-best-stats="moves">0</strong></p>
          </div>
          <div class="stats--container">
            <p class="info">
              time: <strong data-best-stats="timer">00:00</strong></p>
          </div>
        </div>
      </div>
      <button class="btn reset--game__btn" type="button" data-reset-game>reset game</button>
    </dialog>
    <div class="splash--screen" data-screen>
      <div class="heading--container">
        <h2 class="title">
          <span>memory game</span>
        </h2>
        <h3 class="sub--title">can you find matching pairs?</h3>
      </div>
      <button class="btn start--game__btn" data-start-game>start game</button>
    </div>
  `;
}