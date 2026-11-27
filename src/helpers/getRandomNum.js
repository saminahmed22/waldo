export function getRandomNum(range) {
  if (!range && range !== 0) {
    throw new Error("Range has not been provided.");
  }

  const randomNum = Math.floor(Math.random() * (range + 1));

  return randomNum;
}

export function getRandomAngle() {
  const randomAngle = getRandomNum(360);

  return randomAngle > 360 ? Math.abs(360 - randomAngle) : randomAngle;
}
