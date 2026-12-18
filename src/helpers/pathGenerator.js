import { getRandomNum } from "./getRandomNum.js";

import { RayCast } from "./rayCast.js";

export class PathGenerator extends RayCast {
  constructor({
    height = 400,
    width = 400,
    padding = 0,
    favourableAngleRange = 30,
  }) {
    super({ height, width });

    this.padding = padding;
    this.favourableAngleRange = favourableAngleRange;
  }

  getFavourableAngleRange({ angle }) {
    const { isViolating, message } = this.getViolatorMessage({
      request: "number",
      values: [angle],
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
    const { isViolating, message } = this.getViolatorMessage({
      request: "number",
      values: [angle],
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
    const { isViolating, message } = this.getViolatorMessage({
      request: "number",
      values: [wall, x, y],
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
      case "left top":
        paddedX = x + this.padding;
        paddedY = y + this.padding;
        break;
      case "right top":
        paddedX = x - this.padding;
        paddedY = y + this.padding;
        break;
      case "left bottom":
        paddedX = x + this.padding;
        paddedY = y - this.padding;
        break;
      case "right bottom":
        paddedX = x - this.padding;
        paddedY = y - this.padding;
        break;
    }

    return { paddedX, paddedY };
  }

  generate({ posX, posY, angle, steps }) {
    const { isViolating, message } = this.getViolatorMessage({
      request: "number",
      values: [posX, posY, angle, steps],
    });
    if (isViolating) throw new TypeError(message);

    let path = `M ${posX} ${posY} `;

    let targetXOne,
      targetYOne,
      targetXOnePadded,
      targetYOnePadded,
      targetXTwo,
      targetYTwo,
      oldAngle,
      newAngle,
      targetEdgeOne;

    for (let i = 0; i < steps; i++) {
      /*
       Assign angle as the value in the initial run and
       get new favourable angles on the consquitive ones using newAngle
      */
      oldAngle = i === 0 ? angle : newAngle;

      // Get the name of the facing edge and the distance from current position
      ({
        targetPos: { targetLeft: targetXOne, targetTop: targetYOne },

        targetEdgeTitle: targetEdgeOne,
      } = this.cast(
        i === 0
          ? {
              x: posX,
              y: posY,
              angle: oldAngle,
            }
          : {
              x: targetXOne,
              y: targetYOne,
              angle: oldAngle,
            },
      ));

      // Apply padding to the targetDistance for control
      ({ paddedX: targetXOnePadded, paddedY: targetYOnePadded } =
        this.adjustForPadding({
          wall: targetEdgeOne,
          x: targetXOne,
          y: targetYOne,
        }));

      // Get a second target from the target 1,
      newAngle = this.getFavourableAngle({
        angle: oldAngle,
      });

      // Get the name of the facing edge and the distance from target 1
      ({
        targetPos: { targetLeft: targetXTwo, targetTop: targetYTwo },
      } = this.cast({
        x: targetXOne,
        y: targetYOne,
        angle: newAngle,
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

        curveCommand += `Q ${targetXOnePadded} ${targetYOnePadded} ${posX} ${posY} `;
      } else {
        /*
        target 1 with the padding adjusted is the control, while
        target 2 **without the padding adjusted is the [endPositionX, endPositionY] 
        */

        curveCommand += `Q ${targetXOnePadded} ${targetYOnePadded} ${targetXTwo} ${targetYTwo} `;
      }

      path += curveCommand;
    }

    // Attach ending command
    path += "Z";

    return path;
  }
}

const generator = new PathGenerator({
  height: 500,
  width: 500,
  padding: 0,
  favourableAngleRange: 20,
});

const generatedPath = generator.generate({
  posX: 250,
  posY: 250,
  angle: 50,
  steps: 2,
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

    2.0. Assign initial angle to oldAngle if initial run else newAngle

    if initial run, 
    2.1. Use the initial values(props)

    else,
    2.1. Use the previous run values where x = targetXOne, y = targetYOne, angle = oldAngle
        Since these values are used for control command,
        targetXOne, targetYOne. And newAngle is the current direction the line is moving towards.
    

3. Based on the collected required values(targetXOne, targetYOne, oldAngle),
   get the target edge and distance from current position(targetXOne, targetYOne, targetEdgeOne)
    2.1. Based on targetEdgeOne, add or subtract padding from targetXOne, targetYOne(targetXOnePadded, targetYOnePadded)

4. Get a second target:
    3.1. Get a random angle(newAngle):
        3.1.1. The random angle must be a favourable angle from oldAngle, 
        with in the range favourableAngleRange

    3.2. Based on the new generated values(targetXOne, targetYOne, newAngle),
    get the target edge and distance from current target(targetXTwo, targetYTwo, tE2)
        ** to generate new wall, 
        you must use previous values without adjusted padding

5. Attach a quadratic curve command to the path,
    if final run,
    Q [targetXOnePadded, targetYOnePadded] [posX, posY] to create a closing shaping
    
    else,
    Q [targetXOnePadded targetYOnePadded] [targetXTwo, targetYTwo]
    ** Use the padded values as control,
    so that the curve accounts for the padding


6. loop 2-5 given steps times,
    each consquitive runs gets [targetXOne, targetYOne] 
    for x and y values and newAngle for angle
*/
