const { createDino } = require("./dino");
const { createObstacle } = require("./obstacles");
const createScore = () => {
  let score = 0;

  return {
    updateScore: function (world) {
      const { dino, obstacles } = world;
      const dinoRight = dino.getRect().x + dino.getRect().width;

      for (const obstacle of obstacles) {
        const obstacleRight = obstacle.getRect().x + obstacle.getRect().width;

        if (obstacleRight < dinoRight && !obstacle.scored) {
          score++;
          obstacle.scored = true;
        }
      }

      return score;
    },
  };
};

module.exports = { createScore };
