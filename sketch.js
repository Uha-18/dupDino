const r = require("raylib");
const { createGround } = require("./ground");
const { createDino } = require("./dino");
const { createObstacle } = require("./obstacles");
const { isDinoColliding } = require("./collisionDetection");
const { createScore } = require("./score");
const { drawTexture } = require("./textures");

const running = () => {
  return !r.WindowShouldClose();
};

const initalizeWindow = ({ width, height, FPS }) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, "dino");
  r.SetTargetFPS(FPS);
};

const generateObstacle = (world) => {
  const { obstacles, ground } = world;

  const lastObstacle = obstacles[obstacles.length - 1];

  if (!lastObstacle || lastObstacle.canGenerate()) {
    const width = r.GetRandomValue(20, 35);
    const height = r.GetRandomValue(25, 45);
    const speed = 200;

    obstacles.push(createObstacle(ground, width, height, speed));
  }
};

const setup = () => {
  const world = {};
  world.screen = { width: 1000, height: 300, FPS: 60 };
  initalizeWindow(world.screen);
  world.ground = createGround(1000, 300);
  world.dino = createDino();
  world.obstacles = [];
  world.gameOver = false;
  world.score = createScore();
  world.currentScore = 0;
  world.backGround = r.LoadTexture("background.png");

  return world;
};

const update = (world) => {
  if (world.gameOver) return;

  const { dino, obstacles, score } = world;
  const dt = r.GetFrameTime();
  const gravity = { x: 0, y: 1500 };

  if (r.IsKeyPressed(r.KEY_UP) || r.IsKeyPressed(r.KEY_SPACE)) dino.jump();
  dino.update(dt, gravity);

  obstacles.forEach((obstacle) => obstacle.update(dt));
  generateObstacle(world);

  world.obstacles = world.obstacles.filter((obstacle) => !obstacle.isOutside());

  if (isDinoColliding(dino, obstacles)) {
    world.gameOver = true;
  }

  world.currentScore = score.updateScore(world);
};

const draw = (world) => {
  const { ground, dino, obstacles, currentScore, backGround } = world;
  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);
  drawTexture(backGround);
  ground.draw();
  dino.draw();
  obstacles.forEach((obstacle) => obstacle.draw());

  if (world.gameOver) {
    r.DrawText("GAME OVER", 400, 70, 40, r.RED);
  }
  r.DrawText(`Score: ${currentScore}`, 50, 30, 20, r.BLACK);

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
