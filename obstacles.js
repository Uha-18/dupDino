const r = require("raylib");

// use create obstacles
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

    isOutside: function () {
      return rect.x + rect.width < 0;
    },

    getRect: function () {
      return rect;
    },
  };
};

module.exports = { createObstacle };
