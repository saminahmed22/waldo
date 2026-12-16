import { getRandomNum } from "./getRandomNum.js";

export class Generator {
  constructor({
    height = 400,
    width = 400,
    padding = 0,
    favourableAngleRange = 30,
  }) {
    this.top = 0;
    this.bottom = height;
    this.left = 0;
    this.right = width;
    this.padding = padding;
    this.favourableAngleRange = favourableAngleRange;
  }

  /*
  takes 3 property for each param object: {
  name: string, value: as is, expected: type
  }
  */
  getViotatorMessage({ params = [] }) {
    let isViolating = false;
    let message = "";

    params.forEach((param, index) => {
      if (typeof param.value !== param.expected) {
        isViolating = true;

        message += `\n${param.name} : expected ${param.expected} : got ${typeof param.value} -> ${param.value}`;
      }
    });

    return { isViolating, message };
  }

  getTargetEdge() {}

  getTargetDistance({ posX, posY, angle }) {
    const targetEdge = { wall: "top" };
    const targetDistance = { x: 0, y: 0 };

    return { targetEdge, targetDistance };
  }

  getFavourableAngleRange({ angle }) {
    const { isViolating, message } = this.getViotatorMessage({
      params: [{ name: "angle", value: angle, expected: "number" }],
    });
    if (isViolating) throw new TypeError(message);

    angle = Math.abs(angle);
    angle = angle > 360 ? angle % 360 : angle;

    let rangeStart = angle - this.favourableAngleRange / 2;
    rangeStart = rangeStart < 0 ? 0 : rangeStart;

    let rangeEnd = angle + this.favourableAngleRange / 2;
    rangeEnd = rangeEnd > 360 ? 360 : rangeEnd;

    return { rangeStart, rangeEnd };
  }

  getFavourableAngle({ angle }) {
    const { isViolating, message } = this.getViotatorMessage({
      params: [{ name: "angle", value: angle, expected: "number" }],
    });
    if (isViolating) throw new TypeError(message);

    angle = Math.abs(angle);
    angle = angle > 360 ? angle % 360 : angle;

    const { rangeStart, rangeEnd } = this.getFavourableAngleRange({ angle });

    const randomFavourableAngle = getRandomNum({
      min: rangeStart,
      max: rangeEnd,
    });

    return randomFavourableAngle;
  }

  adjustForPadding({ wall, x, y }) {
    const { isViolating, message } = this.getViotatorMessage({
      params: [
        { name: "wall", value: wall, expected: "string" },
        { name: "x", value: x, expected: "number" },
        { name: "y", value: y, expected: "number" },
      ],
    });
    if (isViolating) throw new TypeError(message);

    let paddedX, paddedY;
    switch (wall) {
      case "top":
        paddedX = x;
        paddedY = y + this.padding;
        break;
      case "bottom":
        paddedX = x;
        paddedY = y - this.padding;
        break;
      case "left":
        paddedX = x + this.padding;
        paddedY = y;
        break;
      case "right":
        paddedX = x - this.padding;
        paddedY = y;
        break;
    }

    return { paddedX, paddedY };
  }

  generate({ posX, posY, angle, steps }) {
    const { isViolating, message } = this.getViotatorMessage({
      params: [
        { name: "posX", value: posX, expected: "number" },
        { name: "posY", value: posY, expected: "number" },
        { name: "angle", value: angle, expected: "number" },
        { name: "steps", value: steps, expected: "number" },
      ],
    });
    if (isViolating) throw new TypeError(message);

    let path = `M ${posX} ${posY} `;

    let tX1,
      tY1,
      tX1p,
      tY1p,
      tX2,
      tY2,
      tE1,
      tE2,
      tD1,
      tD2,
      oR,
      nR = undefined;

    for (let i = 0; i < steps; i++) {
      /*
       Assign angle as the value in the initial run and
       get new favourable angles on the consquitive ones using nR
      */
      oR = i === 0 ? angle : nR;

      // Get the name of the facing edge and the distance from current position
      ({
        targetEdge: tE1,
        targetDistance: { x: tX1, y: tY1 },
      } = this.getTargetDistance(
        i === 0
          ? {
              posX: posX,
              posY: posY,
              angle: oR,
            }
          : {
              posX: tX1,
              posY: tY1,
              angle: oR,
            },
      ));

      // Apply padding to the targetDistance for control
      ({ paddedX: tX1p, paddedY: tY1p } = this.adjustForPadding({
        wall: tE1.wall,
        x: tX1,
        y: tY1,
      }));

      // Get a second target from the target 1,
      nR = this.getFavourableAngle({
        angle: oR,
      });

      // Get the name of the facing edge and the distance from target 1
      ({
        targetEdge: tE2,
        targetDistance: { x: tX2, y: tY2 },
      } = this.getTargetDistance({
        tX1,
        tY1,
        nR,
      }));

      /*
      Attach curve command to the path

      the quadratic curve command takes two pair of values: 
      [controlX, controlY] [endPositionX, endPositionY]
      **the starting position is automatically applied
        */
      let curveCommand = "";

      if (i === steps - 1) {
        /*
        For the last run, set the initial position as [endPositionX, endPositionY] to create a closed shape
        */

        curveCommand += `Q ${tX1p} ${tY1p} ${posX} ${posY} `;
      } else {
        /*
        target 1 with the padding adjusted is the control, while
        target 2 **without the padding adjusted is the [endPositionX, endPositionY] 
        */

        curveCommand += `Q ${tX1p} ${tY1p} ${tX2} ${tY2} `;
      }

      path += curveCommand;
    }

    // Attach ending command
    path += "Z";

    return path;
  }
}

const generator = new Generator({
  height: 400,
  width: 400,
  padding: 0,
  favourableAngleRange: 30,
});

const generatedPath = generator.generate({
  posX: 250,
  posY: 250,
  angle: 50,
  steps: 5,
});

console.log(generatedPath);

/*

X = position on x axis
Y = position on y axis
R = rotate value
E = edge
i = initial
t = target
o = old
n = new
p = accounted for padding


variable path = ""

0. Get the canvas properties

1. Attach initial x, y values as the starting command to the path:
   path += "M [x y]"


2. Get required values(x, y, r): 

    2.0. Assign initial angle to oR if initial run else nR

    if initial run, 
    2.1. Use the initial values(props)

    else,
    2.1. Use the previous run values where x = tX1, y = tY1, angle = oR
        Since these values are used for control command,
        tX1, tY1. And nR is the current direction the line is moving towards.
    

3. Based on the collected required values(tX1, tY1, oR),
   get the target edge and distance from current position(tX1, tY1, tE1)
    2.1. Based on tE1, add or subtract padding from tX1, tY1(tX1p, tY1p)

4. Get a second target:
    3.1. Get a random angle(nR):
        3.1.1. The random angle must be a favourable angle from oR, 
        with in the range favourableAngleRange

    3.2. Based on the new generated values(tX1, tY1, nR),
    get the target edge and distance from current target(tX2, tY2, tE2)
        ** to generate new wall, 
        you must use previous values without adjusted padding

5. Attach a quadratic curve command to the path,
    if final run,
    Q [tX1p, tY1p] [posX, posY] to create a closing shaping
    
    else,
    Q [tX1p tY1p] [tX2, tY2]
    ** Use the padded values as control,
    so that the curve accounts for the padding


6. loop 2-5 given steps times,
    each consquitive runs gets [tX1, tY1] 
    for x and y values and nR for angle
*/
