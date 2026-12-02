// Registry of the video players currently loaded on the page, so that starting
// one pauses the others (only one plays at a time).

const players = new Map(); // id -> pause()

export function registerPlayer(id, pause) {
  players.set(id, pause);
  return () => players.delete(id);
}

export function pauseOtherPlayers(id) {
  players.forEach((pause, otherId) => {
    if (otherId !== id) pause();
  });
}
