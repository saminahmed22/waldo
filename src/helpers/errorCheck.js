export default function getViolatorMessage({
  request = "string" | "number" | "object" | "range",
  values = [],
  object,
  range = { start: 0, end: 0, current: 0 },
}) {
  let isViolating = false;
  let message = "";

  if (request === "string") {
    for (const value of values) {
      isViolating = typeof value !== "string";

      if (isViolating) {
        message = `${value} requires a string.`;
        break;
      }
    }
  } else if (request === "number") {
    for (const value of values) {
      isViolating =
        isNaN(value) || !isFinite(value) || typeof value !== "number";

      if (isViolating) {
        message = `${value} requires a number.`;
        break;
      }
    }
  } else if (request === "object") {
    isViolating =
      Array.isArray(object) ||
      typeof object !== "object" ||
      typeof object === "number" ||
      typeof object === "string";

    if (isViolating) {
      message = `${object} requires an object.`;
    }
  } else if (request === "range") {
    const isBelow = range.current < range.start;
    const isAbove = range.current > range.end;

    if (isBelow) {
      isViolating = true;
      message = `Range start needs to be greater than or equal to ${range.start}.`;
    } else if (isAbove) {
      isViolating = true;
      message = `Range start needs to be less than or equal to ${range.end}.`;
    }
  }

  return [isViolating, message];
}
