export function getTimerText({ seconds }) {
  if (!seconds && seconds !== 0) {
    throw new Error("No second amount has been provided.");
  }

  const wrappedMinutes = `${Math.floor(seconds / 60)}`;
  const wrappedSeconds = `${seconds % 60}`;

  const minutesText =
    wrappedMinutes.length > 1 ? wrappedMinutes : `0${wrappedMinutes}`;

  const secondsText =
    wrappedSeconds.length > 1 ? wrappedSeconds : `0${wrappedSeconds}`;

  const text = `${minutesText} : ${secondsText}`;

  return text;
}
