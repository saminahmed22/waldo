import { getRandomNum } from "./getRandomNum.js";
import getViolatorMessage from "./errorCheck.js";

import { RayCast } from "./rayCast.js";

export class PathGenerator extends RayCast {
  constructor({
    height = 500,
    width = 500,
    padding = 0,
    favourableAngleRange = 45,
  }) {
    super({ height, width });

    this.padding = padding;
    this.favourableAngleRange = favourableAngleRange;
  }

  /* 
  For edges,

 I have the edge name and value,
Simply take the edge's opposite axis,
Take the actual size of that axis's, the bigger one.
For example,
If the target edge is bottom, it's opposite aixs is x,
Whos size is the width of the viewport.

Now, divide the size in two, if the final position on the opposite axis is less than the divided value, it's left otherwise right.

E.g.,

Hitting the bottom edge,
opposite axis is x,
So take the viewport width, lets say 500,
Half it, 250.

Now thw final position turns out to be 233, 600,
Take the x axis's value.
Compare it with the halved value of the viewports width.

233 < 250, so it's hitting the left side.

Given the fact that, bottom covers the 180-0 deg range,
It's left side covers 180-270deg.
So pick a random number from that range, and return it.


Another example,
Hitting the left edge,
opposite axis is y,
So take the viewport height, lets say 600,
Half it, 300.

Now thw final position turns out to be 0, 350,
Take the y axis's value.
Compare it with the halved value of the viewports width.

350 > 300, so it's hitting the right side.

Given the fact that, bottom covers the 270-90 deg range,
It's left right covers 0-90deg.
So pick a random number from that range, and return it.





1. Do nothing, return random:
     1. Range is 0
     2. Edge is corner, and angle is greater than or equal to 90
     3. Not an corner but edge range equals to 180
2. Pick a random side, return random.
    1. Edge is a corner
    2. Not an corner, but current angle is a quadrantal angle
  */
  getFavourableRange({ edge, range = { start: 0, end: 0 } }) {
    let [isViolating, message] = getViolatorMessage({
      request: "string",
      values: { edge },
    });
    if (isViolating) throw new TypeError(message);
    [isViolating, message] = getViolatorMessage({
      request: "object",
      values: { range },
    });
    if (isViolating) throw new TypeError(message);
    [isViolating, message] = getViolatorMessage({
      request: "number",
      values: { start: range.start, end: range.end },
    });
    if (isViolating) throw new TypeError(message);

    const left =
      range.start + this.favourableAngleRange < 360
        ? [
            {
              start: range.start,
              end: range.start + this.favourableAngleRange,
            },
          ]
        : [
            { start: range.start, end: 360 },
            {
              start: 0,
              end: range.start + this.favourableAngleRange - 360,
            },
          ];

    const right =
      range.end - this.favourableAngleRange > 0
        ? [
            {
              start: range.end - this.favourableAngleRange,
              end: range.end,
            },
          ]
        : [
            { start: 360 + (range.end - this.favourableAngleRange), end: 360 },
            { start: 0, end: range.end },
          ];

    return { left, right };
  }

  // Angle is only being use to check if it's a quadrantal angle or not
  getFavourableAngle({ angle, edge, x, y }) {
    //#region
    let [isViolating, message] = getViolatorMessage({
      request: "number",
      values: { angle, x, y },
    });
    if (isViolating) throw new TypeError(message);

    [isViolating, message] = getViolatorMessage({
      request: "string",
      values: { edge },
    });
    if (isViolating) throw new TypeError(message);
    //#endregion

    // Normalize angle
    if (angle > 360) {
      angle = angle - 360;
    }

    //#region Fixed values
    const validRanges = {
      left: [
        { start: 270, end: 360 },
        { start: 0, end: 90 },
      ],

      right: [{ start: 90, end: 270 }],

      top: [{ start: 0, end: 180 }],

      bottom: [{ start: 180, end: 360 }],

      "left top": [{ start: 0, end: 90 }],

      "right top": [{ start: 90, end: 180 }],

      "right bottom": [{ start: 180, end: 270 }],

      "left bottom": [{ start: 270, end: 360 }],
    };

    const corners = ["left top", "right top", "left bottom", "right bottom"];
    const quadrantalAngles = [0, 90, 180, 270, 360];
    //#endregion

    const fullRange = validRanges[edge];

    /*
      Return a random angle from the full valid range

      1. Range is 0
      2. Edge is corner, and rangeAngle is greater than or equal to 90
      3. Not an corner but  rangeAngle is greater than or equal to 180
    */
    if (
      this.favourableAngleRange <= 0 ||
      (corners.includes(edge) && this.favourableAngleRange >= 90) ||
      (!corners.includes(edge) && this.favourableAngleRange >= 180)
    ) {
      if (fullRange.length > 1) {
        const randomPart =
          fullRange[getRandomNum({ min: 0, max: fullRange.length - 1 })];

        return getRandomNum({ min: randomPart.start, max: randomPart.end });
      }

      return getRandomNum({ min: fullRange[0].start, max: fullRange[0].end });
    }

    let ranges;

    // Handles fixed ranges, based on the partitions they have(only left has two)
    if (fullRange.length === 1) {
      ranges = this.getFavourableRange({ edge, range: fullRange[0] });
    } else {
      /* 
        this case only covers the left edge I guess?

        the left edge covers 270-180deg range. Meaning it needs to get wrapped when it goes over 360,
        so I've splitted the range into two parts.
        partOne covers the fisrt part, and only the left side of part one is the actual left side coverage for the given position.
        same goes for partTwo, but for this case, right side is the one that covers the actual right side.
        */

      // Ignoring edges, so might be a bug
      const partOne = this.getFavourableRange({ edge, range: fullRange[0] });

      const left = partOne.left;

      const partTwo = this.getFavourableRange({ edge, range: fullRange[1] });
      const right = partTwo.right;

      ranges = { left, right };
    }

    if (
      corners.includes(edge) ||
      (!corners.includes(edge) && quadrantalAngles.includes(angle))
    ) {
      /* 
    1. The edge is being hit is an corner, and the angle matches the one from the canvas center
    2. The edge is NOT a corner but the angle is an quadrantal angle
    */

      const randomPart = getRandomNum({ min: 0, max: 1 })
        ? ranges.left[0]
        : ranges.right[0];

      const randomAngle = getRandomNum({
        min: randomPart.start,
        max: randomPart.end,
      });

      return randomAngle;
    } else {
      /*
    1. All ranges have two parts, right and left.
    2. Pick the side the ray is heading towards, regardless the edge type.

    I have the edge name and value,
    Simply take the edge's opposite axis,
    Take the actual size of that axis's, the bigger one.
    For example,
    If the target edge is bottom, it's opposite aixs is x,
    Whos size is the width of the viewport.
    Now, divide the size in two, if the final position on the opposite axis is less than the divided value, it's left otherwise right.
    */

      const oppositeAxisTitle = edge === "top" || edge === "bottom" ? "x" : "y";

      const oppositeAxisValue = oppositeAxisTitle === "x" ? x : y;

      const oppositeAxisSize =
        oppositeAxisTitle === "x" ? this.right : this.bottom;

      const oppositeAxisCenter = oppositeAxisSize / 2;

      const targetSide =
        oppositeAxisValue < oppositeAxisCenter ? "left" : "right";

      const favourablePart = ranges[targetSide][0];

      const randomAngle = getRandomNum({
        min: favourablePart.start,
        max: favourablePart.end,
      });

      return randomAngle;
    }
  }

  adjustForPadding({ wall, x, y }) {
    let [isViolating, message] = getViolatorMessage({
      request: "number",
      values: { x, y },
    });
    if (isViolating) throw new TypeError(message);

    [isViolating, message] = getViolatorMessage({
      request: "string",
      values: { wall },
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
    const [isViolating, message] = getViolatorMessage({
      request: "number",
      values: { posX, posY, angle, steps },
    });
    if (isViolating) throw new TypeError(message);

    let path = `M ${posX} ${posY} `;

    let controlX,
      controlY,
      controlXPadded,
      controlYPadded,
      targetX,
      targetY,
      endPointX,
      endPointY,
      targetEdge;

    //#region
    /*
  I need 3 positions to create a curve.
  starting, control, and end.

  on first run,
  initial pos = [0, 0],

  casts a ray,
  ges the first control = [1920, 0]

  craete padded version of the control

  wherever the first control lands, 
  get an angle of that edge's valid range,
  casts another ray from control with new angle,
  gets the target = [877, 1080]
  

  stop in the midpoint, since the same starting point and ending point at the end won't create a smooth curve.


  thus creates an curve with the padded control and target.

  do not need to care for the current position since the pen is already there.

  on the second run,
  now, convert the first target into control = the convered mid points 

  another variable, one is targetx,y and the one is ending x, y

  from the control, 
  get an angle,
  casts another ray from control with new angle,
  gets the target = [x, y]

  and loop
  */

    //#endregion

    /* 
    Step: 1
    On the inital run,
    the first target positions will always be control,
    Uses the initial values
    */
    //  This is Q1
    ({
      targetPos: { targetLeft: controlX, targetTop: controlY },
      targetEdgeTitle: targetEdge,
    } = this.cast({
      x: posX,
      y: posY,
      angle,
    }));

    // Step 2
    for (let i = 0; i < steps; i++) {
      if (i !== 0) {
        controlX = targetX;
        controlY = targetY;
      }

      // Apply padding to the control
      ({ paddedX: controlXPadded, paddedY: controlYPadded } =
        this.adjustForPadding({
          wall: targetEdge,
          x: controlX,
          y: controlY,
        }));

      // Get a new angle using the current pen position, which is the controlY and controlY
      angle = this.getFavourableAngle({
        angle,
        edge: targetEdge,
        x: controlX,
        y: controlY,
      });

      // Get a second target from the previously casted position
      // This is Q2
      ({
        targetPos: { targetLeft: targetX, targetTop: targetY },
        targetEdgeTitle: targetEdge,
      } = this.cast({
        x: controlX,
        y: controlY,
        angle,
      }));

      // Get midpoint, where the curve ends
      endPointX = (controlX + targetX) / 2;
      endPointY = (controlY + targetY) / 2;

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

        curveCommand += `Q ${controlXPadded} ${controlYPadded} ${posX} ${posY} `;
      } else {
        /*
        control points with the padding adjusted is the control, while
        end points
        */

        curveCommand += `Q ${controlXPadded} ${controlYPadded} ${endPointX}  ${endPointY} `; // Space needed for chaining and visual
      }

      path += curveCommand;
    }

    // Attach ending command
    path += "Z";

    return path;
  }
}

/*___OUTDATED
ANGLE SELECTION WHEN SITTING ON AN EDGE OR A CORNER

Favourable range:
- Always use its absolute value.
- It cannot exceed 180 degrees. If it does, set it to 180.
- Reason: above 180 it would create an infinite loop (algorithmically, not literally).


=====================================================
SCENARIO 1: SITTING ON AN EDGE (NOT A CORNER)
=====================================================

Rule:
- An edge blocks 180 degrees on its side.
- E.g. sitting on the right edge, anything in 270-90 returns the same edge as the
  target indefinitely.
- The new angle must come from the opposite 180 degree range, while accounting
  for the favourable angle.
- E.g. with a favourable angle of 60 on the right edge, the random angle can only
  be from 90-150 or 210-270.

Full available range per edge (before applying the favourable range):
- left:   270-90
- right:  90-270
- top:    0-180
- bottom: 180-0

Getting the favourable ranges for an edge:
- Each edge range has a starting point and an end point. Angles cannot go below
  the start or above the end.
- Add the favourable range to the starting point to get the end of the first
  sub-range.
- Subtract the favourable range from the ending point to get the start of the
  second sub-range.
- For each sub-range, the higher number becomes the max and the lower number
  becomes the min.
- If a result goes below 0, wrap it within the 360 degree range:
  360 - abs(result).

Examples with a favourable range of 60:
- left:
- 270-90
    # for ove 360deg scenarios:
    1. 270 + 180 = 450  
    ->  450 > 360 
    -> 450-360 = 90, 90 + 270 = 360 
    -> 270 - 360


    2. 270 + 95 = 365  
    ->  365 > 360 
    -> 365-360 = 5, 5 + 270 = 275 
    -> 270 - 275

Test for bottom with a favourable range of 180:

       270 + 180 = 450
      ->  wrap: abs(360 - abs(450)) = 110  ->  270 + 110 = 

      270 + 180 = 450 > 360, since I'm trying to go over 


    90 - 60  = 30   ->  30-90
- right:
- 90-270
    90 + 60  = 150  ->  90-150
    270 - 60 = 210  ->  210-270
- top:
- 0-180
    0 + 60   = 60   ->  0-60
    180 - 60 = 120  ->  120-180
- bottom:
- 180-0
    180 + 60 = 240  ->  180-240
    0 - 60   = -60  ->  wrap: 360 - abs(-60) = 300  ->  300-360

Test for bottom with a favourable range of 180:
    180 + 180 = 360  ->  180-360
    0 - 180   = -180 ->  wrap: 360 - abs(-180) = 180  ->  180-360

Picking the angle:
- Pick one of the two sub-ranges at random, then pick a random number within it.


if it goes over 360 or under 0, instead of one, return two ranges.
Pick one side, then if ther are more than one range for that side, pick one of them, both picks should be random.


=====================================================
SCENARIO 2: SITTING AT A CORNER
=====================================================

Rule:
- A corner blocks 270 degrees from its direction.
- Only a 90 degree range is available, and that whole range is what the favourable
  range works within.
- E.g. sitting at top-right, the random angle can only come from 90-180. With a
  favourable range of 60, that becomes 90-150 or 120-180.

Available range per corner (numbered 1-4):
- 1: top-left      0-90
- 2: top-right     90-180
- 3: bottom-right  180-270
- 4: bottom-left   270-0 (270-360)
    with a favourable range of 60: 270-330 or 300-360

Getting the corner range from its number:
- Max of the range   = corner number * 90
- Start of the range = (corner number * 90) - 90

Limit (same logic as edges, but the range cannot go over 90 degrees):
- If the favourable range, as is or doubled, is greater than or equal to 90
  degrees, simply pick a random number within the whole corner range.
- If it is below 90, split it like the edges.
- Example (top-left, favourable range of 30):
    0 + 30  = 30  ->  0-30
    90 - 30 = 60  ->  60-90

Picking the angle:
- Pick a random sub-range (or the whole corner range if the limit above applies),
  then pick a random number within it.
*/

/*___OUTDATED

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
