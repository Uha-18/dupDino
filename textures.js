const r = require("raylib");

const drawTexture = function (texture) {
  r.DrawTexturePro(
    texture,
    { x: 0, y: 0, width: texture.width, height: texture.height },
    { x: 0, y: 0, width: 1000, height: 300 },
    { x: 0, y: 0 },
    0,
    r.WHITE,
  );
};

module.exports = { drawTexture };
