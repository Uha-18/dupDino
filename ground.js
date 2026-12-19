const r = require("raylib");

const createGround = function (width, height) {
  const y = height * 0.66;
  return {
    draw: function () {
      r.DrawLine(0, y, width, y, r.BLACK);
    },
    pointAbove: function (length) {
      const pointX = width * 0.08;
      const pointY = y - length;

      return { pointX, pointY };
    },
  };
};

module.exports = { createGround };
