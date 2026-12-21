const r = require("raylib");
const { createGround } = require("./ground");

const createDino = function (ground) {
  let isOnGround = true;
  const velocity = { x: 0, y: 0 };
  // don't create another ground
  const dinoPos = createGround(r.GetScreenWidth(), r.GetScreenHeight());
  const { pointX, pointY } = dinoPos.pointAbove(30);
  const rect = {
    x: pointX,
    y: pointY,
    width: 30,
    height: 30,
  };

  return {
    draw: function () {
      r.DrawRectangleRec(rect, r.DARKGREEN);
    },

    jump: function () {
      if (!isOnGround) return;

      velocity.y = -600;
      isOnGround = false;
    },

    update: function (dt, gravity) {
      velocity.y += gravity.y * dt;
      rect.y += velocity.y * dt;

      // use ground isbelow
      if (rect.y >= pointY) {
        rect.y = pointY;
        velocity.y = 0;
        isOnGround = true;
      }
    },
    getRect: function () {
      return rect;
    },
  };
};

module.exports = { createDino };
