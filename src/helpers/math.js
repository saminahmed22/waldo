// Helpers
import getViewPortSize from "./getViewPortSize";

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

export function rayCast({ xPos, yPos, angleRadian, vpT, vpL }) {
  /*
  Edge values

  Inverted as pixel value grows from left -> right and top -> bottom, for top and left values
  so right and bottom values are the max height and width of the viewport
  */
  const edgeValues = {
    top: 0,
    bottom: vpT,
    left: 0,
    right: vpL,
  };

  // Changes in both axis
  const { dx, dy } = getMovementsOnAxis({ angleRadian });

  // Distance from all edges
  const { aDistance: xLeftDistance, bDistance: xRightDistance } = getDistance({
    A: edgeValues.left,
    B: edgeValues.right,
    pos: xPos,
    movement: dx,
  });

  const { aDistance: yTopDistance, bDistance: yBottomDistance } = getDistance({
    A: edgeValues.top,
    B: edgeValues.bottom,
    pos: yPos,
    movement: dy,
  });

  // Steps from all edges
  const { aSteps: xleftSteps, bSteps: xRightSteps } = getSteps({
    aDistance: xLeftDistance,
    bDistance: xRightDistance,
    movement: dx,
  });

  const { aSteps: yTopSteps, bSteps: yBottomSteps } = getSteps({
    aDistance: yTopDistance,
    bDistance: yBottomDistance,
    movement: dy,
  });

  // Validate the edge steps values,
  // removing  values that are infinite and less than 1
  const validValues = [xleftSteps, xRightSteps, yTopSteps, yBottomSteps].filter(
    (x) => {
      return Number.isFinite(x) && x >= 0;
    },
  );

  // Get the target edge based on the lowest steps required
  const { targetEdgeTitle, targetEdgeValue } = getTargetEdge({
    validValues,
    rightSteps: xRightSteps,
    leftSteps: xleftSteps,
    topSteps: yTopSteps,
  });

  // Get the target coordinates
  const targetPos = getFinalPositions({
    xPos,
    yPos,

    dx,
    dy,

    targetEdgeValue,
  });

  return {
    edgeValues,
    dx,
    dy,
    xLeftDistance,
    xRightDistance,
    yTopDistance,
    yBottomDistance,
    xleftSteps,
    xRightSteps,
    yTopSteps,
    yBottomSteps,
    validValues,
    targetEdgeTitle,
    targetEdgeValue,
    targetPos,
  };
}

export function convertToRadian({ angle }) {
  return angle * (Math.PI / 180);
}

export function getMovementsOnAxis({ angleRadian }) {
  const dx = (angle) => {
    const movement = Number(Math.sin(angle).toFixed(4));

    return Math.abs(movement) < 0.00000000001 ? 0 : movement;
  };

  const dy = (angle) => {
    const movement = Number(Math.cos(angle).toFixed(4));

    return Math.abs(movement) < 0.00000000001 ? 0 : movement * -1;
  };

  return { dx: dx(angleRadian), dy: dy(angleRadian) };
}

export function getDistance({ A, B, pos, movement }) {
  const aDistance = movement ? A - pos : 0;
  const bDistance = movement ? B - pos : 0;

  return { aDistance, bDistance };
}

export function getSteps({ aDistance, bDistance, movement }) {
  const aSteps = movement ? aDistance / movement : 0;
  const bSteps = movement ? bDistance / movement : 0;

  return { aSteps, bSteps };
}

export function getTargetEdge({
  validValues,
  rightSteps,
  leftSteps,
  topSteps,
}) {
  const targetEdgeValue = Math.min(...validValues);

  let targetEdgeTitle;

  if (targetEdgeValue === rightSteps) {
    targetEdgeTitle = "right";
  } else if (targetEdgeValue === leftSteps) {
    targetEdgeTitle = "left";
  } else if (targetEdgeValue === topSteps) {
    targetEdgeTitle = "top";
  } else {
    targetEdgeTitle = "bottom";
  }

  return {
    targetEdgeTitle,
    targetEdgeValue,
  };
}

export function getFinalPositions({
  leftPos,
  topPos,
  dx,
  dy,
  targetEdgeValue,
}) {
  const left = leftPos + dx * targetEdgeValue;
  const top = topPos + dy * targetEdgeValue;

  return { top: top >= 1 ? top : 0, left: left >= 1 ? left : 0 };
}

export function logValues(valuesToLog = {}) {
  console.table(valuesToLog);
}

export function getTargetPositions({ topPos, leftPos, angle }) {
  // Viewport top and left values
  const { top: vpT, left: vpL } = getViewPortSize();

  //Convert degrees into radians
  const angleRadian = convertToRadian({ angle });

  // Casts a ray to calculate the target wall and position
  const rayCastedValues = rayCast({
    xPos: leftPos,
    yPos: topPos,
    angleRadian,
    vpL,
    vpT,
  });

  logValues({
    vpT,
    vpL,

    topPos,
    leftPos,
    angle,
    angleRadian,

    ...rayCastedValues,
  });

  return { targetPos: rayCastedValues.targetPos };
}
