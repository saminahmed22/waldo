export function getRandomNum({ min = 0, max = 10 }) {
  const randomNum = Math.floor(Math.random() * (max + 1));

  if (randomNum < min) {
    return randomNum + min;
  } else {
    return randomNum;
  }
}
