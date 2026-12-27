export function getRandomNum({ min = 0, max = 10 }) {
  const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;

  return randomNum;
}
