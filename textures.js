const r = require("raylib");

const drawTexture = function () {
  return {
    background: function (texture) {
      r.DrawTexturePro(
        texture,
        { x: 0, y: 0, width: texture.width, height: texture.height },
        { x: 0, y: 0, width: r.GetScreenWidth(), height: r.GetScreenHeight() },
        { x: 0, y: 0 },
        0,
        r.WHITE,
      );
    },
  };
};

module.exports = { drawTexture };
