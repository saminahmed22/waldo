import { getRandomNum } from "./getRandomNum.js";

export default function getPoissionSamplings({
  height = 50,
  width = 50,
  radius = 10,
  options = { maximumTrialBeforeRejection: 30 },
}) {
  const confimedPoints = [];
  const activePoints = [];

  // Get a one dimensional array containing grids for the given canvas
  const { grid, rows, columns, boxWidth } = getGrid({ height, width, radius });

  // Get the position of the inital candidate
  const startingX = getRandomNum({ min: 0, max: width });
  const startingY = getRandomNum({ min: 0, max: height });
  const candidatePosition = [startingX, startingY];

  // Get the target cell for the candidate
  const targetColumn = Math.floor(startingX / boxWidth);
  const targetRow = Math.floor(startingY / boxWidth);
  const targetCell = targetColumn + targetRow * columns;

  // Place the candidate in the target cell
  grid[targetCell] = candidatePosition;
  activePoints.push(candidatePosition);

  // Select random candidate
  while (activePoints.length) {
    const randomIndex = Math.floor(
      getRandomNum({ min: 0, max: activePoints.length - 1 }),
    );

    const randomActivePoint = activePoints[randomIndex];

    let found = false;

    for (let i = 0; i < options.maximumTrialBeforeRejection; i++) {
      const randomAngle = (getRandomNum({ min: 0, max: 360 }) * Math.PI) / 180;

      const randomMagnitude = getRandomNum({ min: radius, max: 2 * radius });

      const offsetX = Math.cos(randomAngle);
      const offsetY = Math.sin(randomAngle);

      const newDistanceX = randomMagnitude * offsetX;
      const newDistanceY = randomMagnitude * offsetY;

      const newXPos = randomActivePoint[0] + newDistanceX;
      const newYPos = randomActivePoint[1] + newDistanceY;

      const newColPos = Math.floor(newXPos / boxWidth);
      const newRowPos = Math.floor(newYPos / boxWidth);

      if (
        newColPos > -1 &&
        newRowPos > -1 &&
        newColPos < columns &&
        newRowPos < rows &&
        !grid[newColPos + newRowPos * columns]
      ) {
        let acceptable = true;

        for (let j = -2; j <= 2; j++) {
          for (let k = -2; k <= 2; k++) {
            const neighborIndex = newColPos + j + (newRowPos + k) * columns;

            const neighbor = grid[neighborIndex];

            if (!neighbor) continue; // if there is no neghbor, skip distance check

            // Calculdate Distance
            const distanceFromNeighbor = Math.sqrt(
              (neighbor[0] - newXPos) ** 2 + (neighbor[1] - newYPos) ** 2,
            );

            if (distanceFromNeighbor < radius) {
              acceptable = false;
            }
          }
        }

        // If the new position is not too close to any neighbor
        // add it to the grid and the activePoints array
        if (acceptable) {
          found = true;

          const sample = [Math.floor(newXPos), Math.floor(newYPos)];

          grid[newColPos + newRowPos * columns] = sample;

          activePoints.push(sample);
          confimedPoints.push(sample);

          break;
        }
      }
    }

    if (!found) {
      activePoints.splice(randomIndex, 1);
    }
  }

  return confimedPoints;
}

function getGrid({ height, width, radius }) {
  const grid = [];

  const boxWidth = radius / Math.sqrt(2);

  const rows = Math.floor(height / boxWidth);
  const columns = Math.floor(width / boxWidth);

  for (let i = 0; i < rows * columns; i++) {
    grid[i] = undefined;
  }

  return { grid, rows, columns, boxWidth };
}
