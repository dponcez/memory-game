import { MATCH_STORE_KEY } from 'hooks/storage.js';

export function createGameSessionManager({
  players = {
    human: { id: 'human', name: 'John', attempts: 0, matches: 0, errors: 0, turns: 0 },
    cpu: {id: 'cpu', name: 'cpu', attempts: 0, matches: 0, errors: 0, turns: 0 }
  },
  turnTimeSec = 10,
  storageKey = MATCH_STORE_KEY,
  onChangeTurn,
  onTickTurn,
  onEndTimeTurn
}){
  const createStats = () => ({
    human: { ...players.human, attempts: 0, matches: 0, errors: 0, turns: 0 },
    cpu: { ...players.cpu, attempts: 0, matches: 0, errors: 0, turns: 0 },
  });

  const readSavedState = () => {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return null;

    try {
      const saved = JSON.parse(stored);
      const validPlayer = (player) =>
        player &&
        ["attempts", "matches", "errors", "turns"].every(
          (key) => Number.isInteger(player[key]) && player[key] >= 0,
        );

      if (
        saved?.version !== 1 ||
        !["human", "cpu"].includes(saved.actualTurn) ||
        !Number.isInteger(saved.remainingTime) ||
        saved.remainingTime < 1 ||
        !validPlayer(saved.stats?.human) ||
        !validPlayer(saved.stats?.cpu)
      ) {
        throw new Error("Saved turn data has an invalid format.");
      }

      return saved;
    } catch (error) {
      console.warn(
        "Saved turn data could not be restored; starting a new match.",
        error,
      );
      localStorage.removeItem(storageKey);
      return null;
    }
  };

  const savedState = readSavedState();
  let actualTurn = savedState?.actualTurn ?? "human";
  let remainingTime = savedState?.remainingTime ?? turnTimeSec;
  let intervalId = null;
  let totalPairs = 0;
  let resolvedPairs = 0;
  let active = false;
  let stats = savedState
    ? {
        human: { ...players.human, ...savedState.stats.human },
        cpu: { ...players.cpu, ...savedState.stats.cpu },
      }
    : createStats();

  let hasRestoredState = Boolean(savedState);

  function clearTimer() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function persist() {
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        version: 1,
        actualTurn,
        remainingTime,
        stats: {
          human: { ...stats.human },
          cpu: { ...stats.cpu },
        },
      }),
    );
  }

  function initTurnTimer({ resetTime = true, countTurn = true } = {}) {
    clearTimer();

    if (resetTime) remainingTime = turnTimeSec;
    if (countTurn) stats[actualTurn].turns += 1;

    if (typeof onTickTurn === "function") {
      onTickTurn({ actualTurn, remainingTime });
    }
    persist();

    intervalId = setInterval(() => {
      if (!active) return;
      remainingTime -= 1;

      persist();
      if (typeof onTickTurn === "function") {
        onTickTurn({ actualTurn, remainingTime });
      }

      if (remainingTime <= 0) {
        clearTimer();

        if (typeof onEndTimeTurn === "function") {
          onEndTimeTurn({ actualTurn });
        }
        alternateTurn("time_end");
      }
    }, 1000);
  }

  function alternateTurn(motive) {
    if (!active) return;
    actualTurn = actualTurn === "human" ? "cpu" : "human";

    persist();
    if (typeof onChangeTurn === "function") {
      onChangeTurn({ actualTurn, motive });
    }

    initTurnTimer();
  }

  function startRound(pairCount) {
    totalPairs = pairCount;
    resolvedPairs = 0;
    active = true;

    if (hasRestoredState) {
      hasRestoredState = false;
      initTurnTimer({ resetTime: false, countTurn: false });
    } else {
      initTurnTimer({ countTurn: stats[actualTurn].turns === 0 });
    }
  }

  function pauseTurn() {
    clearTimer();
    persist();
  }

  function pause() {
    active = false;
    clearTimer();
    persist();
  }

  function resume() {
    if (active || totalPairs === 0) return;
    active = true;

    initTurnTimer({ resetTime: false, countTurn: false });
  }

  function resolveAttempts({ isActive, playerId = actualTurn }) {
    if (!active || playerId !== actualTurn) return;
    stats[playerId].attempts += 1;

    if (isActive) {
      stats[playerId].matches += 1;
      resolvedPairs += 1;
      persist();
      // Un acierto conserva el turno y renueva su tiempo.
      initTurnTimer();
    } else {
      stats[playerId].errors += 1;
      persist();
      alternateTurn("error_matching");
    }
  }

  function stop() {
    active = false;
    clearTimer();
  }

  function reset() {
    stop();
    actualTurn = "human";
    remainingTime = turnTimeSec;
    resolvedPairs = 0;
    totalPairs = 0;
    stats = createStats();
    hasRestoredState = false;
    localStorage.removeItem(storageKey);

    if (typeof onTickTurn === "function") {
      onTickTurn({ actualTurn, remainingTime });
    }
  }

  return {
    startRound,
    pauseTurn,
    pause,
    resume,
    resolveAttempts,
    stop,
    reset,
    isActive: () => active,
    isHumanTurn: () => actualTurn === "human",
    isCpuTurn: () => actualTurn === "cpu",
    getStates: () => ({
      actualTurn,
      remainingTime,
      resolvedPairs,
      totalPairs,
      stats: {
        human: { ...stats.human },
        cpu: { ...stats.cpu },
      },
    }),
  };
}