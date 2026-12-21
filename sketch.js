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

const initWindow = ({ width, height, FPS }) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, "dino");
  r.SetTargetFPS(FPS);
};

// use these functions in obstacle.js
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

const createWorld = () => {
  const screen = { width: 1000, height: 300, FPS: 60 };
  const ground = createGround(1000, 300);
  const dino = createDino();
  const obstacles = [];
  const gameOver = false;
  const score = createScore();
  const currentScore = 0;
  const backGround = r.LoadTexture("background.png");
  const draw = drawTexture();
  const jumpSound = r.LoadSound("jumpSound.wav");
  const endSound = r.LoadSound("endSound.wav");

  return {
    screen,
    dino,
    ground,
    obstacles,
    gameOver,
    score,
    currentScore,
    backGround,
    draw,
    jumpSound,
    endSound,
  };
};

const setup = () => {
  const world = createWorld();

  initWindow(world.screen);
  r.InitAudioDevice();

  return world;
};

const update = (world) => {
  if (world.gameOver) return;

  const { dino, obstacles, score, jumpSound, endSound } = world;
  const dt = r.GetFrameTime();
  const gravity = { x: 0, y: 1500 };

  if (r.IsKeyPressed(r.KEY_UP) || r.IsKeyPressed(r.KEY_SPACE)) {
    r.PlaySound(jumpSound);
    dino.jump();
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
  // obstacles.draw();

  if (world.gameOver) {
    r.DrawText("GAME OVER", 400, 70, 40, r.RED);
  }
  r.DrawText(`Score: ${currentScore}`, 50, 30, 20, r.BLACK);

  r.EndDrawing();
};

const teardown = (world) => {
  const { endSound, jumpSound, backGround } = world;
  r.CloseWindow();
  r.UnloadTexture(backGround);
  r.UnloadSound(endSound);
  r.UnloadSound(jumpSound);
  r.CloseAudioDevice();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
