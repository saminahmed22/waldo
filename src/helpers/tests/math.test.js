import * as math from "../math.js";

describe("Radian conversion", () => {
  const angleRadian = math.convertToRadian({ angle: 45 });

  // 45 degrees = 0.7853981633974483 radians
  it("should convert degrees to radian correctly", () => {
    expect(angleRadian).equals(0.7853981633974483);
  });
});

describe("Movements on axes", () => {
  describe("Hanlde non-quadrantal angles", () => {
    const angleRadian = math.convertToRadian({ angle: 45 });

    const { dx, dy } = math.getMovementsOnAxis({ angleRadian });

    it("should give correct horizontal(dx) movement based on given angle", () => {
      expect(dx).equals(0.7071);
    });

    it("should give correct vertical(dy) movement based on given angle", () => {
      expect(dy).equals(-0.7071);
    });
  });

  describe("Hanlde quadrantal angles", () => {
    const angleRadian0 = math.convertToRadian({ angle: 0 });
    const angleRadian90 = math.convertToRadian({ angle: 90 });

    const { dx: dx0 } = math.getMovementsOnAxis({ angleRadian: angleRadian0 });
    const { dy: dy0 } = math.getMovementsOnAxis({
      angleRadian: angleRadian90,
    });

    it("should return 0 as horizontal movement for 0 degrees angle", () => {
      expect(dx0).equals(0);
    });

    it("should return 0 as vertical movement for 90 degrees angle", () => {
      expect(dy0).equals(0);
    });
  });
});

describe("Distance from edges", () => {
  const [top, bottom] = [0, 1080];
  const [left, right] = [0, 1920];

  const [x, y] = [0, 0];

  const angleRadian = math.convertToRadian({ angle: 0 });

  const { dx, dy } = math.getMovementsOnAxis({ angleRadian });

  it("should return correct distance on horizontal axis", () => {
    const { aDistance, bDistance } = math.getDistance({
      A: left,
      B: right,
      pos: x,
      movement: dx,
    });

    expect(aDistance).equals(0);

    expect(bDistance).equals(0);
  });

  it("should return correct distance on vertical axis", () => {
    const { aDistance, bDistance } = math.getDistance({
      A: top,
      B: bottom,
      pos: y,
      movement: dy,
    });

    expect(aDistance).equals(0);

    expect(bDistance).equals(1080);
  });
});
