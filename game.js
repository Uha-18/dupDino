const r = require("raylib");
const { makeGame } = require("./sketch");

const initalizeWindow = function (width, height) {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, "dino");
  r.SetTargetFPS(50);
};

const main = function () {
  const window = initalizeWindow(1000, 300);
  const game = makeGame(window);
  while (!r.WindowShouldClose()) {
    game.update();
    game.draw();
  }
  r.CloseWindow();
};
main();
