import { PathGenerator } from "../pathGenerator";

describe("Favourable angle generate", () => {
  const generator = new PathGenerator({
    height: 500,
    width: 500,
    padding: 0,
    favourableAngleRange: 60,
  });

  it("should return a normal range when the given angle is within 0-360", () => {
    const { rangeStart, rangeEnd } = generator.getFavourableAngleRange({
      angle: 60,
    });

    expect(rangeStart).equals(30);
    expect(rangeEnd).equals(90);
  });

  it("should wrap range when going under 0", () => {
    const { rangeStart, rangeEnd } = generator.getFavourableAngleRange({
      angle: 0,
    });

    expect(rangeStart).equals(0);
    expect(rangeEnd).equals(30);
  });

  it("should wrap range when going over 360", () => {
    const { rangeStart, rangeEnd } = generator.getFavourableAngleRange({
      angle: 350,
    });

    expect(rangeStart).equals(320);
    expect(rangeEnd).equals(360);
  });

  it("should handle angles over 360", () => {
    const { rangeStart, rangeEnd } = generator.getFavourableAngleRange({
      angle: 800,
    });

    expect(rangeStart).equals(50);
    expect(rangeEnd).equals(110);
  });

  it("should handle negative angles", () => {
    const { rangeStart, rangeEnd } = generator.getFavourableAngleRange({
      angle: -60,
    });

    expect(rangeStart).equals(30);
    expect(rangeEnd).equals(90);
  });

  it("should handle invalid types", () => {
    expect(() => {
      generator.getFavourableAngleRange({
        angle: "Hello",
      });
    }).toThrow(TypeError);
  });

  it("should return [0, 230] as range with 360 as favourable angle value", () => {
    const innerGenerator = new PathGenerator({
      height: 500,
      width: 500,
      padding: 0,
      favourableAngleRange: 360,
    });

    const { rangeStart, rangeEnd } = innerGenerator.getFavourableAngleRange({
      angle: 50,
    });

    expect(rangeStart).equals(0);
    expect(rangeEnd).equals(230);
  });

  it("should return [50, 50] as range with 0 as favourable angle value", () => {
    const innerGenerator = new PathGenerator({
      height: 500,
      width: 500,
      padding: 0,
      favourableAngleRange: 0,
    });

    const { rangeStart, rangeEnd } = innerGenerator.getFavourableAngleRange({
      angle: 50,
    });

    expect(rangeStart).equals(50);
    expect(rangeEnd).equals(50);
  });
});

describe("Adjusting padding based on facing edge", () => {
  const generator = new PathGenerator({
    height: 500,
    width: 500,
    padding: 20,
    favourableAngleRange: 30,
  });

  it("should add padding only to X when facing left", () => {
    const { paddedX, paddedY } = generator.adjustForPadding({
      wall: "left",
      x: 0,
      y: 50,
    });

    expect(paddedX).equals(20);
    expect(paddedY).equals(50);
  });

  it("should sub padding only from X when facing right", () => {
    const { paddedX, paddedY } = generator.adjustForPadding({
      wall: "right",
      x: 1920,
      y: 50,
    });

    expect(paddedX).equals(1900);
    expect(paddedY).equals(50);
  });

  it("should add padding only to Y when facing top", () => {
    const { paddedX, paddedY } = generator.adjustForPadding({
      wall: "top",
      x: 50,
      y: 0,
    });

    expect(paddedX).equals(50);
    expect(paddedY).equals(20);
  });

  it("should sub padding only from Y when facing bottom", () => {
    const { paddedX, paddedY } = generator.adjustForPadding({
      wall: "bottom",
      x: 50,
      y: 1080,
    });

    expect(paddedX).equals(50);
    expect(paddedY).equals(1060);
  });
});
