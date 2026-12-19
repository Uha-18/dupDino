const r = require("raylib");

const createObstacle = function (ground, width, height, speed) {
  const { pointY } = ground.pointAbove(0);

  const rect = {
    x: r.GetScreenWidth(),
    y: pointY - height,
    width,
    height,
  };

  const velocity = { x: -speed, y: 0 };

  return {
    draw: function () {
      r.DrawRectangleRec(rect, r.DARKGRAY);
    },

    update: function (dt) {
      rect.x += velocity.x * dt;
    },
    canGenerate: function () {
      return rect.x < 650;
    },
  };
};

module.exports = { createObstacle };
