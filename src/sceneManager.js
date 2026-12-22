
scenes = [envelope, shanghai, travel, train, lny, travel, sakura, travel, hanoi, travel, irving, travel, heart, future]

export function start() {
  for (let i = 0; i<scenes.length(); i++) {
    scenes[i].enter();
    scenes[i].exit();
  }
}
