export default function getViolatorMessage({
  request = "string" | "number" | "object" | "range",
  values = {},
  range = { start: 0, end: 0, current: 0 },
}) {
  const handleString = () => {
    for (const [key, value] of Object.entries(values)) {
      const isViolating = typeof value !== "string";

      if (isViolating) {
        const message = `"${key}" requires a string.`;

        return [isViolating, message];
      }
    }

    return [false, null];
  };

  const handleNumber = () => {
    for (const [key, value] of Object.entries(values)) {
      const isViolating =
        isNaN(value) || !isFinite(value) || typeof value !== "number";

      if (isViolating) {
        const message = `"${key}" requires a number.`;

        return [isViolating, message];
      }
    }

    return [false, null];
  };

  const handleObject = () => {
    for (const [key, value] of Object.entries(values)) {
      const isViolating =
        Array.isArray(value) ||
        typeof value !== "object" ||
        typeof value === "number" ||
        typeof value === "string";

      if (isViolating) {
        const message = `"${key}" requires an object.`;

        return [isViolating, message];
      }
    }

    return [false, null];
  };

  const handleRange = () => {
    let isViolating = false;
    let message = "";

    const isBelow = range.current < range.start;
    const isAbove = range.current > range.end;

    if (isBelow) {
      isViolating = true;
      message = `Range start needs to be greater than or equal to ${range.start}.`;
    } else if (isAbove) {
      isViolating = true;
      message = `Range start needs to be less than or equal to ${range.end}.`;
    }

    return [isViolating, message];
  };

  switch (request) {
    case "string":
      return handleString();

    case "number":
      return handleNumber();

    case "object":
      return handleObject();

    case "range":
      return handleRange();

    default:
      return "This request is not supported.";
  }
}

console.log(
  getViolatorMessage({ request: "string", values: { test: "hello" } }),
);
