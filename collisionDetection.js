const r = require("raylib");

const isDinoColliding = (dino, obstacles) => {
  return obstacles.some((obstacle) =>
    r.CheckCollisionRecs(dino.getRect(), obstacle.getRect()),
  );
};

module.exports = { isDinoColliding };
