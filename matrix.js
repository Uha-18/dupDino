const r = require("raylib");

const createSpinner = () => {
  let angle = 0;
  let da = 15;
  let maxDa = 720;
  return {
    update: function (dt) {
      da += 20 * dt;
      da = Math.min(da, maxDa);
      angle += da * dt;
    },
    draw: function () {
      r.rlPushMatrix();
      r.rlRotatef(angle, 0, 0, 1);
      r.DrawLine(-50, 0, 50, 0, r.WHITE);
      r.DrawLine(0, -50, 0, 50, r.WHITE);
      r.rlPopMatrix();
    },
  };
};

const createHelicopter = (x, y) => {
  const spinner = createSpinner();
  let angle = 0;
  let speed = 2;
  return {
    turnLeft: function () {
      angle--;
    },
    turnRight: function () {
      angle++;
    },
    moveForward: function (dt) {
      x += Math.cos((angle * Math.PI) / 180) * speed;
      y += Math.sin((angle * Math.PI) / 180) * speed;
    },
    update: function (dt) {
      spinner.update(dt);
    },
    draw: function () {
      r.rlPushMatrix();
      r.rlTranslatef(x, y, 0);
      r.rlRotatef(angle, 0, 0, 1);
      r.DrawRectangle(-65, -5, 70, 10, r.DARKBLUE);
      r.DrawEllipse(-5, 0, 30, 15, r.DARKBLUE);
      r.DrawEllipse(-65, 0, 8, 8, r.DARKBLUE);
      spinner.draw();
      r.rlPopMatrix();
    },
  };
};

const main = () => {
  r.InitWindow(400, 400, "Fun");
  r.SetTargetFPS(50);

  const helicopter = createHelicopter(200, 200);
  while (!r.WindowShouldClose()) {
    const dt = r.GetFrameTime();
    if (r.IsKeyDown(r.KEY_UP)) helicopter.moveForward();
    if (r.IsKeyDown(r.KEY_RIGHT)) helicopter.turnRight();
    if (r.IsKeyDown(r.KEY_LEFT)) helicopter.turnLeft();

    helicopter.update(dt);
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    helicopter.draw();
    r.EndDrawing();
  }
};

main();
