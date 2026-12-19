const r = require("raylib");
const { createGround } = require("./ground");
const { createDino } = require("./dino");

const running = () => {
  return !r.WindowShouldClose();
};

const initalizeWindow = ({ width, height, FPS }) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, "dino");
  r.SetTargetFPS(FPS);
};

const setup = () => {
  const world = {};
  world.screen = { width: 1000, height: 300, FPS: 60 };
  initalizeWindow(world.screen);
  world.ground = createGround(1000, 300);
  world.dino = createDino();

  return world;
};

const update = (world) => {
  const { dino } = world;
  const dt = r.GetFrameTime();
  const gravity = { x: 0, y: 1500 };

  if (r.IsKeyPressed(r.KEY_UP) || r.IsKeyPressed(r.KEY_SPACE)) dino.jump();
  dino.update(dt, gravity);
};

const draw = (world) => {
  const { ground, dino } = world;
  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);

  ground.draw();
  dino.draw();

  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
