/*

** Agendas **
x = Hrizontal axis
y = Vrtial axis
pos = Psition on an axis
vpL = Wdth of the view port, maximum left position, x axis value
vpT = Hight of the view port, maximum top position, y axis value
dx = Movements in horizontal direction
dy = Movements in vertical direction
*/

export class RayCast {
  constructor({ height, width }) {
    this.top = 0;
    this.bottom = height;
    this.left = 0;
    this.right = width;
  }

  /*
  takes 3 property for each param object: {
  name: string, value: as is, expected: type
  }
  */
  getViolatorMessage({
    request = "string" | "number" | "object",
    values = [],
    object,
  }) {
    let isViolating = false;
    let message = "";

    if (request === "string") {
      for (const value of values) {
        isViolating = typeof value !== "string";

        if (isViolating) break;
      }

      message = "Requires a string.";
    } else if (request === "number") {
      for (const value of values) {
        isViolating =
          isNaN(value) || !isFinite(value) || typeof value !== "number";

        if (isViolating) break;
      }

      message = "Requires a number.";
    } else if (request === "object") {
      isViolating =
        Array.isArray(object) ||
        typeof object !== "object" ||
        typeof object === "number" ||
        typeof object === "string";

      message = "Requires an object";
    }

    return [isViolating, message];
  }

  convertToRadian({ angle }) {
    let [isViolating, message] = this.getViolatorMessage({
      request: "number",
      values: [angle],
    });
    if (isViolating) throw new TypeError(message);

    return angle * (Math.PI / 180);
  }

  getMovementsOnAxis({ angleRadian }) {
    let [isViolating, message] = this.getViolatorMessage({
      request: "number",
      values: [angleRadian],
    });
    if (isViolating) throw new TypeError(message);

    const getDx = (angle) => {
      const movement = Number(Math.cos(angle));

      return Math.abs(movement) < 0.00000000001 ? 0 : movement;
    };

    const getDy = (angle) => {
      const movement = Number(Math.sin(angle));

      return Math.abs(movement) < 0.00000000001 ? 0 : movement;
    };

    return { dx: getDx(angleRadian), dy: getDy(angleRadian) };
  }

  getDistance({ x, y }) {
    let [isViolating, message] = this.getViolatorMessage({
      request: "number",
      values: [x, y],
    });
    if (isViolating) throw new TypeError(message);

    const distanceFromLeft = this.left - x;
    const distanceFromRight = this.right - x;

    const distanceFromTop = this.top - y;
    const distanceFromBottom = this.bottom - y;

    return {
      distanceFromLeft,
      distanceFromRight,
      distanceFromTop,
      distanceFromBottom,
    };
  }

  getFacingWall({
    dx,
    dy,
    distances = {
      distanceFromLeft: 0,
      distanceFromRight: 0,
      distanceFromTop: 0,
      distanceFromBottom: 0,
    },
  }) {
    let [isViolating, message] = this.getViolatorMessage({
      request: "number",
      values: [dx, dy, ...Object.values(distances)],
    });
    if (isViolating) throw new TypeError(message);

    [isViolating, message] = this.getViolatorMessage({
      request: "object",
      object: distances,
    });
    if (isViolating) throw new TypeError(message);

    const walls = {};

    // for x axis
    if (Math.sign(dx) > 0) {
      walls["distanceFromRight"] = distances.distanceFromRight;
    } else if (Math.sign(dx) < 0) {
      walls["distanceFromLeft"] = distances.distanceFromLeft;
    }

    // for y axis
    if (Math.sign(dy) > 0) {
      walls["distanceFromBottom"] = distances.distanceFromBottom;
    } else if (Math.sign(dy) < 0) {
      walls["distanceFromTop"] = distances.distanceFromTop;
    }

    return walls;
  }

  getSteps({ dx, dy, facingWalls = {} }) {
    let [isViolating, message] = this.getViolatorMessage({
      request: "number",
      values: [dx, dy, ...Object.values(facingWalls)],
    });
    if (isViolating) throw new TypeError(message);

    const steps = {};

    Object.entries(facingWalls).forEach(([key, value]) => {
      switch (key) {
        // covering over bounds

        case "distanceFromLeft":
          steps["stepsFromLeft"] = value / dx;
          break;

        case "distanceFromRight":
          steps["stepsFromRight"] = value / dx;
          break;

        case "distanceFromTop":
          steps["stepsFromTop"] = value / dy;
          break;

        case "distanceFromBottom":
          steps["stepsFromBottom"] = value / dy;
          break;
      }
    });

    return steps;
  }

  getTargetEdgeTitle({ dx, dy, targetLeft, targetTop }) {
    let [isViolating, message] = this.getViolatorMessage({
      request: "number",
      values: [dx, dy, targetLeft, targetTop],
    });
    if (isViolating) throw new TypeError(message);

    /* Covering singular movement */
    if (!dx) {
      return dy < 0 ? "top" : "bottom";
    } else if (!dy) {
      return dx < 0 ? "left" : "right";
    }

    // Handling corners
    if (
      // top left
      (Math.round(targetLeft) === this.left &&
        Math.round(targetTop) === this.top) ||
      // top right
      (Math.round(targetLeft) === this.right &&
        Math.round(targetTop) === this.top) ||
      // bottom left
      (Math.round(targetLeft) === this.left &&
        Math.round(targetTop) === this.bottom) ||
      // bottom right
      (Math.round(targetLeft) === this.right &&
        Math.round(targetTop) === this.bottom)
    ) {
      const titleArr = [];

      titleArr.push(dx < 0 ? "left" : "right");
      titleArr.push(dy < 0 ? "top" : "bottom");

      return titleArr.join(" ");
    }

    // Handling dual movement
    if (targetLeft === this.left || targetLeft === this.right) {
      return dx < 0 ? "left" : "right";
    } else if (targetTop === this.top || targetTop === this.bottom) {
      return dy < 0 ? "top" : "bottom";
    }
  }

  getFinalPositions({ leftPos, topPos, dx, dy, steps }) {
    let [isViolating, message] = this.getViolatorMessage({
      request: "number",
      values: [leftPos, topPos, dx, dy],
    });
    if (isViolating) throw new TypeError(message);

    [isViolating, message] = this.getViolatorMessage({
      request: "object",
      object: steps,
    });
    if (isViolating) throw new TypeError(message);

    const winningEdge = Math.min(...Object.values(steps));

    const targetLeft = Math.round(leftPos + dx * winningEdge);
    const targetTop = Math.round(topPos + dy * winningEdge);

    return { targetLeft, targetTop };
  }

  cast({ x, y, angle }) {
    let [isViolating, message] = this.getViolatorMessage({
      request: "number",
      values: [x, y, angle],
    });
    if (isViolating) throw new TypeError(message);

    //Convert degrees into radians
    const angleRadian = this.convertToRadian({ angle });

    // Movements in both axis
    const { dx, dy } = this.getMovementsOnAxis({ angleRadian });

    // Distance from all edges
    const {
      distanceFromLeft,
      distanceFromRight,
      distanceFromTop,
      distanceFromBottom,
    } = this.getDistance({
      x,
      y,
    });

    // Get the facing wall
    const facingWalls = this.getFacingWall({
      dx,
      dy,
      distances: {
        distanceFromLeft,
        distanceFromRight,
        distanceFromTop,
        distanceFromBottom,
      },
    });

    // Steps from all edges
    const steps = this.getSteps({
      dx,
      dy,
      x,
      y,
      facingWalls,
    });

    // Get the target coordinates
    const targetPos = this.getFinalPositions({
      leftPos: x,
      topPos: y,
      dx,
      dy,
      steps,
    });

    // Get the target edge based on the lowest steps required
    const targetEdgeTitle = this.getTargetEdgeTitle({
      dx,
      dy,
      targetLeft: targetPos.targetLeft,
      targetTop: targetPos.targetTop,
    });

    return {
      x,
      y,
      angle,
      angleRadian,
      dx,
      dy,
      facingWalls,
      steps,
      targetPos,
      targetEdgeTitle,
    };
  }
}
