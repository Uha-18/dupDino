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
  r.InitAudioDevice();

  world.ground = createGround(1000, 300);
  world.dino = createDino();
  world.obstacles = [];
  world.gameOver = false;

  world.score = createScore();
  world.currentScore = 0;

  world.backGround = r.LoadTexture("background.png");
  world.draw = drawTexture();

  world.jumpSound = r.LoadSound("jumpSound.wav");
  world.endSound = r.LoadSound("endSound.wav");

  return world;
};

const update = (world) => {
  if (world.gameOver) return;

  const { dino, obstacles, score, jumpSound, endSound } = world;
  const dt = r.GetFrameTime();
  const gravity = { x: 0, y: 1500 };

  if (r.IsKeyPressed(r.KEY_UP) || r.IsKeyPressed(r.KEY_SPACE)) {
    (r.PlaySound(jumpSound), dino.jump());
  }
  dino.update(dt, gravity);

  obstacles.forEach((obstacle) => obstacle.update(dt));
  generateObstacle(world);

  world.obstacles = world.obstacles.filter((obstacle) => !obstacle.isOutside());

  if (isDinoColliding(dino, obstacles)) {
    r.PlaySound(endSound);
    world.gameOver = true;
  }

  world.currentScore = score.updateScore(world);
};

const draw = (world) => {
  const { ground, dino, obstacles, currentScore, draw } = world;
  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);
  draw.background(world.backGround);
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
  r.UnloadTexture();
  r.CloseAudioDevice();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
