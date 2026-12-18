import { RayCast } from "../rayCast";

function getClass(height = 500, width = 500) {
  const rayCast = new RayCast({
    height,
    width,
  });

  return rayCast;
}

describe("rayCast.convertToRadian", () => {
  const rayCast = getClass();

  describe("common angles", () => {
    it("should convert 0 degrees to 0 radians", () => {
      const angleRadian = rayCast.convertToRadian({ angle: 0 });

      expect(angleRadian).toBeCloseTo(0, 10);
    });

    // 45 degrees = 0.7853981633974483 radians
    it("should convert 45 degrees to PI / 4 radians", () => {
      const angleRadian = rayCast.convertToRadian({ angle: 45 });

      expect(angleRadian).equals(0.7853981633974483);
    });

    it("should convert 90 degrees to PI / 2 radians", () => {
      const angleRadian = rayCast.convertToRadian({ angle: 90 });

      expect(angleRadian).toBeCloseTo(Math.PI / 2, 10);
    });

    it("should convert 180 degrees to PI radians", () => {
      const angleRadian = rayCast.convertToRadian({ angle: 180 });

      expect(angleRadian).toBeCloseTo(Math.PI, 10);
    });

    it("should convert 270 degrees to 3 * PI / 2 radians", () => {
      const angleRadian = rayCast.convertToRadian({ angle: 270 });

      expect(angleRadian).toBeCloseTo((3 * Math.PI) / 2, 10);
    });

    it("should convert 360 degrees to 2 * PI radians", () => {
      const angleRadian = rayCast.convertToRadian({ angle: 360 });

      expect(angleRadian).toBeCloseTo(2 * Math.PI, 10);
    });
  });

  describe("non-standard angles", () => {
    it("should convert a fractional angle (22.5 degrees) to PI / 8 radians", () => {
      const angleRadian = rayCast.convertToRadian({ angle: 22.5 });

      expect(angleRadian).toBeCloseTo(Math.PI / 8, 10);
    });

    it("should convert a negative angle (-90 degrees) to -PI / 2 radians", () => {
      const angleRadian = rayCast.convertToRadian({ angle: -90 });

      expect(angleRadian).toBeCloseTo(-Math.PI / 2, 10);
    });

    it("should convert an angle above 360 (720 degrees) to 4 * PI radians without wrapping", () => {
      const angleRadian = rayCast.convertToRadian({ angle: 720 });

      expect(angleRadian).toBeCloseTo(4 * Math.PI, 10);
    });
  });

  describe("invalid input", () => {
    it("should throw a TypeError for a non-numeric string", () => {
      expect(() => {
        rayCast.convertToRadian({ angle: "Hello" });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for a numeric string", () => {
      expect(() => {
        rayCast.convertToRadian({ angle: "45" });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for undefined", () => {
      expect(() => {
        rayCast.convertToRadian({ angle: undefined });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for null", () => {
      expect(() => {
        rayCast.convertToRadian({ angle: null });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError when the angle property is missing", () => {
      expect(() => {
        rayCast.convertToRadian({});
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for NaN", () => {
      expect(() => {
        rayCast.convertToRadian({ angle: NaN });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for Infinity", () => {
      expect(() => {
        rayCast.convertToRadian({ angle: Infinity });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for -Infinity", () => {
      expect(() => {
        rayCast.convertToRadian({ angle: -Infinity });
      }).toThrow(TypeError);
    });
  });
});

describe("rayCast.getMovementsOnAxis", () => {
  const rayCast = getClass();

  const getMovements = (angle) => {
    const angleRadian = rayCast.convertToRadian({ angle });
    return rayCast.getMovementsOnAxis({ angleRadian });
  };

  const expectMovements = (angle, x, y) => {
    const { dx, dy } = getMovements(angle);

    expect(dx).toBeCloseTo(x, 10);
    expect(dy).toBeCloseTo(y, 10);
  };

  describe("Quadrantal angles", () => {
    it("should move right at 0 deg", () => {
      expectMovements(0, 1, 0);
    });

    it("should move down at 90 deg", () => {
      expectMovements(90, 0, 1);
    });

    it("should move left at 180 deg", () => {
      expectMovements(180, -1, 0);
    });

    it("should move up at 270 deg", () => {
      expectMovements(270, 0, -1);
    });
  });

  describe("Diagonal angles", () => {
    it("should move down and right at 45 deg", () => {
      expectMovements(45, Math.SQRT1_2, Math.SQRT1_2);
    });

    it("should move down and left at 135 deg", () => {
      expectMovements(135, -Math.SQRT1_2, Math.SQRT1_2);
    });

    it("should move up and left at 225 deg", () => {
      expectMovements(225, -Math.SQRT1_2, -Math.SQRT1_2);
    });

    it("should move up and right at 315 deg", () => {
      expectMovements(315, Math.SQRT1_2, -Math.SQRT1_2);
    });
  });

  describe("Other angles", () => {
    it("should handle an uneven angle like 30 deg", () => {
      expectMovements(30, Math.sqrt(3) / 2, 0.5);
    });

    it("should handle angles above 360 deg", () => {
      expectMovements(405, Math.SQRT1_2, Math.SQRT1_2);
    });

    it("should handle negative angles", () => {
      expectMovements(-90, 0, -1);
    });
  });

  describe("Invalid types", () => {
    it("should throw when angleRadian is missing", () => {
      expect(() => {
        rayCast.getMovementsOnAxis({});
      }).toThrow(TypeError);
    });

    it("should throw for a string", () => {
      expect(() => {
        rayCast.getMovementsOnAxis({ angleRadian: "1.5" });
      }).toThrow(TypeError);
    });

    it("should throw for null", () => {
      expect(() => {
        rayCast.getMovementsOnAxis({ angleRadian: null });
      }).toThrow(TypeError);
    });

    it("should throw for a boolean", () => {
      expect(() => {
        rayCast.getMovementsOnAxis({ angleRadian: true });
      }).toThrow(TypeError);
    });

    it("should throw for an object", () => {
      expect(() => {
        rayCast.getMovementsOnAxis({ angleRadian: {} });
      }).toThrow(TypeError);
    });
  });
});

describe("rayCast.getDistance", () => {
  const rayCast = getClass();

  it("should provide correct distance from center", () => {
    const distances = rayCast.getDistance({ x: 300, y: 270 });

    expect(distances.distanceFromLeft).equals(-300);
    expect(distances.distanceFromRight).equals(200);
    expect(distances.distanceFromTop).equals(-270);
    expect(distances.distanceFromBottom).equals(230);
  });

  it("should provide correct distance from corner", () => {
    const distances = rayCast.getDistance({ x: 0, y: 0 });

    expect(distances.distanceFromLeft).equals(0);
    expect(distances.distanceFromRight).equals(500);
    expect(distances.distanceFromTop).equals(0);
    expect(distances.distanceFromBottom).equals(500);
  });

  it("should throw when provided a non-number value", () => {
    expect(() => {
      rayCast.getDistance({ x: Infinity, y: "Hello" }).toThrow(TypeError);
    });

    expect(() => {
      rayCast.getDistance({ x: -Infinity, y: NaN }).toThrow(TypeError);
    });
  });
});

describe("rayCast.getFacingWall", () => {
  const rayCast = getClass();
  // position (200, 300) on a 500 x 500 canvas
  const distances = {
    distanceFromLeft: -200,
    distanceFromRight: 300,
    distanceFromTop: -300,
    distanceFromBottom: 200,
  };

  const facing = (dx, dy, values = distances) =>
    rayCast.getFacingWall({ dx, dy, distances: values });

  describe("movement on one axis", () => {
    it("should return the right wall for positive dx", () => {
      expect(facing(1, 0)).toEqual({ distanceFromRight: 300 });
    });

    it("should return the left wall for negative dx", () => {
      expect(facing(-1, 0)).toEqual({ distanceFromLeft: -200 });
    });

    it("should return the bottom wall for positive dy", () => {
      expect(facing(0, 1)).toEqual({ distanceFromBottom: 200 });
    });

    it("should return the top wall for negative dy", () => {
      expect(facing(0, -1)).toEqual({ distanceFromTop: -300 });
    });
  });

  describe("movement on both axes", () => {
    it("should return the left and bottom walls", () => {
      expect(facing(-0.6, 0.8)).toEqual({
        distanceFromLeft: -200,
        distanceFromBottom: 200,
      });
    });

    it("should return the right and top walls", () => {
      expect(facing(0.6, -0.8)).toEqual({
        distanceFromRight: 300,
        distanceFromTop: -300,
      });
    });

    it("should include an axis with a small movement", () => {
      expect(facing(0.001, 1)).toEqual({
        distanceFromRight: 300,
        distanceFromBottom: 200,
      });
    });
  });

  describe("edge cases", () => {
    it("should return an empty object when there is no movement", () => {
      expect(facing(0, 0)).toEqual({});
    });

    it("should keep a 0 distance when already on the facing wall", () => {
      const onRightWall = {
        distanceFromLeft: -500,
        distanceFromRight: 0,
        distanceFromTop: -300,
        distanceFromBottom: 200,
      };

      expect(facing(1, 0, onRightWall)).toEqual({ distanceFromRight: 0 });
    });
  });

  describe("invalid types", () => {
    it("should throw when dx is missing", () => {
      expect(() => {
        rayCast.getFacingWall({ dy: 1, distances });
      }).toThrow(TypeError);
    });

    it("should throw when dy is missing", () => {
      expect(() => {
        rayCast.getFacingWall({ dx: 1, distances });
      }).toThrow(TypeError);
    });

    it("should throw for a non-number dx", () => {
      expect(() => {
        facing("1", 0);
      }).toThrow(TypeError);
    });

    it("should throw for a non-number dy", () => {
      expect(() => {
        facing(0, "1");
      }).toThrow(TypeError);
    });

    it("should throw for a non-number distance on a wall it isn't facing", () => {
      expect(() => {
        facing(1, 0, { ...distances, distanceFromLeft: "-200" });
      }).toThrow(TypeError);
    });
  });
});

describe("rayCast.getSteps", () => {
  const rayCast = getClass();

  const stepsFor = (dx, dy, facingWalls) =>
    rayCast.getSteps({ dx, dy, facingWalls });

  describe("movement on one axis", () => {
    it("should return the steps to the right wall", () => {
      const steps = stepsFor(1, 0, { distanceFromRight: 250 });

      expect(steps).toEqual({ stepsFromRight: 250 });
    });

    it("should return the steps to the left wall", () => {
      const steps = stepsFor(-1, 0, { distanceFromLeft: -250 });

      expect(steps).toEqual({ stepsFromLeft: 250 });
    });

    it("should return the steps to the bottom wall", () => {
      const steps = stepsFor(0, 1, { distanceFromBottom: 250 });

      expect(steps).toEqual({ stepsFromBottom: 250 });
    });

    it("should return the steps to the top wall", () => {
      const steps = stepsFor(0, -1, { distanceFromTop: -250 });

      expect(steps).toEqual({ stepsFromTop: 250 });
    });
  });

  describe("movement on both axes", () => {
    it("should return the steps to the right and bottom walls", () => {
      const steps = stepsFor(0.8, 0.6, {
        distanceFromRight: 240,
        distanceFromBottom: 300,
      });

      expect(steps.stepsFromRight).toBeCloseTo(300, 4);
      expect(steps.stepsFromBottom).toBeCloseTo(500, 4);
    });

    it("should return the steps to the left and top walls", () => {
      const steps = stepsFor(-0.6, -0.8, {
        distanceFromLeft: -150,
        distanceFromTop: -400,
      });

      expect(steps.stepsFromLeft).toBeCloseTo(250, 4);
      expect(steps.stepsFromTop).toBeCloseTo(500, 4);
    });
  });

  describe("invalid types", () => {
    it("should throw for a non-number dx", () => {
      expect(() => {
        stepsFor("1", 0, { distanceFromRight: 250 });
      }).toThrow(TypeError);
    });

    it("should throw for a non-number dy", () => {
      expect(() => {
        stepsFor(0, "1", { distanceFromBottom: 250 });
      }).toThrow(TypeError);
    });

    it("should throw for a non-number distance", () => {
      expect(() => {
        stepsFor(1, 0, { distanceFromRight: "250" });
      }).toThrow(TypeError);
    });
  });
});

describe("rayCast.getTargetEdgeTitle", () => {
  const rayCastHD = getClass(1080, 1920);
  const rayCastPotreyed = getClass(2400, 1080);
  const rayCastBox = getClass();

  describe("one axis of movement", () => {
    it("should return right when moving right", () => {
      const name = rayCastBox.getTargetEdgeTitle({
        dx: 1,
        dy: 0,
        targetLeft: 500,
        targetTop: 250,
      });

      expect(name).equals("right");
    });

    it("should return left when moving left", () => {
      const name = rayCastBox.getTargetEdgeTitle({
        dx: -1,
        dy: 0,
        targetLeft: 0,
        targetTop: 250,
      });

      expect(name).equals("left");
    });

    it("should return bottom when moving down", () => {
      const name = rayCastBox.getTargetEdgeTitle({
        dx: 0,
        dy: 1,
        targetLeft: 250,
        targetTop: 500,
      });

      expect(name).equals("bottom");
    });

    it("should return top when moving up", () => {
      const name = rayCastBox.getTargetEdgeTitle({
        dx: 0,
        dy: -1,
        targetLeft: 250,
        targetTop: 0,
      });

      expect(name).equals("top");
    });
  });

  describe("two axes of movement", () => {
    describe("hitting one wall", () => {
      it("should return right when the ray ends on the right wall", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: 0.8,
          dy: 0.6,
          targetLeft: 500,
          targetTop: 437.5,
        });

        expect(name).equals("right");
      });

      it("should return bottom when the ray ends on the bottom wall", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: 0.6,
          dy: 0.8,
          targetLeft: 437.5,
          targetTop: 500,
        });

        expect(name).equals("bottom");
      });

      it("should return left when the ray ends on the left wall", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: -0.8,
          dy: -0.6,
          targetLeft: 0,
          targetTop: 62.5,
        });

        expect(name).equals("left");
      });

      it("should return top when the ray ends on the top wall", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: -0.6,
          dy: -0.8,
          targetLeft: 62.5,
          targetTop: 0,
        });

        expect(name).equals("top");
      });
    });

    describe("hitting a corner", () => {
      it("should return right bottom for the bottom-right corner", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: Math.SQRT1_2,
          dy: Math.SQRT1_2,
          targetLeft: 500,
          targetTop: 500,
        });

        expect(name).equals("right bottom");
      });

      it("should return left bottom for the bottom-left corner", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: -Math.SQRT1_2,
          dy: Math.SQRT1_2,
          targetLeft: 0,
          targetTop: 500,
        });

        expect(name).equals("left bottom");
      });

      it("should return left top for the top-left corner", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: -Math.SQRT1_2,
          dy: -Math.SQRT1_2,
          targetLeft: 0,
          targetTop: 0,
        });

        expect(name).equals("left top");
      });

      it("should return right top for the top-right corner", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: Math.SQRT1_2,
          dy: -Math.SQRT1_2,
          targetLeft: 500,
          targetTop: 0,
        });

        expect(name).equals("right top");
      });

      it("should treat a floating point difference as the corner", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: Math.SQRT1_2,
          dy: Math.SQRT1_2,
          targetLeft: 499.99999999999994,
          targetTop: 500,
        });

        expect(name).equals("right bottom");
      });
    });

    describe("running along a wall", () => {
      it("should return only right from the top-left to the top-right corner", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: 1,
          dy: 0,
          targetLeft: 500,
          targetTop: 0,
        });

        expect(name).equals("right");
      });

      it("should return only bottom from the top-right to the bottom-right corner", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: 0,
          dy: 1,
          targetLeft: 500,
          targetTop: 500,
        });

        expect(name).equals("bottom");
      });

      it("should return only left from the bottom-right to the bottom-left corner", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: -1,
          dy: 0,
          targetLeft: 0,
          targetTop: 500,
        });

        expect(name).equals("left");
      });

      it("should return only top from the bottom-left to the top-left corner", () => {
        const name = rayCastBox.getTargetEdgeTitle({
          dx: 0,
          dy: -1,
          targetLeft: 0,
          targetTop: 0,
        });

        expect(name).equals("top");
      });
    });
  });

  describe("edge center to opposite corners", () => {
    it("should return right top from the left edge center", () => {
      const hd = rayCastHD.getTargetEdgeTitle({
        dx: 0.8,
        dy: -0.6,
        targetLeft: 1920,
        targetTop: 0,
      });
      const tall = rayCastPotreyed.getTargetEdgeTitle({
        dx: 0.8,
        dy: -0.6,
        targetLeft: 1080,
        targetTop: 0,
      });
      const box = rayCastBox.getTargetEdgeTitle({
        dx: 0.8,
        dy: -0.6,
        targetLeft: 500,
        targetTop: 0,
      });

      expect(hd).equals("right top");
      expect(tall).equals("right top");
      expect(box).equals("right top");
    });

    it("should return right bottom from the left edge center", () => {
      const hd = rayCastHD.getTargetEdgeTitle({
        dx: 0.8,
        dy: 0.6,
        targetLeft: 1920,
        targetTop: 1080,
      });
      const tall = rayCastPotreyed.getTargetEdgeTitle({
        dx: 0.8,
        dy: 0.6,
        targetLeft: 1080,
        targetTop: 2400,
      });
      const box = rayCastBox.getTargetEdgeTitle({
        dx: 0.8,
        dy: 0.6,
        targetLeft: 500,
        targetTop: 500,
      });

      expect(hd).equals("right bottom");
      expect(tall).equals("right bottom");
      expect(box).equals("right bottom");
    });

    it("should return left top from the right edge center", () => {
      const hd = rayCastHD.getTargetEdgeTitle({
        dx: -0.8,
        dy: -0.6,
        targetLeft: 0,
        targetTop: 0,
      });
      const tall = rayCastPotreyed.getTargetEdgeTitle({
        dx: -0.8,
        dy: -0.6,
        targetLeft: 0,
        targetTop: 0,
      });
      const box = rayCastBox.getTargetEdgeTitle({
        dx: -0.8,
        dy: -0.6,
        targetLeft: 0,
        targetTop: 0,
      });

      expect(hd).equals("left top");
      expect(tall).equals("left top");
      expect(box).equals("left top");
    });

    it("should return left bottom from the right edge center", () => {
      const hd = rayCastHD.getTargetEdgeTitle({
        dx: -0.8,
        dy: 0.6,
        targetLeft: 0,
        targetTop: 1080,
      });
      const tall = rayCastPotreyed.getTargetEdgeTitle({
        dx: -0.8,
        dy: 0.6,
        targetLeft: 0,
        targetTop: 2400,
      });
      const box = rayCastBox.getTargetEdgeTitle({
        dx: -0.8,
        dy: 0.6,
        targetLeft: 0,
        targetTop: 500,
      });

      expect(hd).equals("left bottom");
      expect(tall).equals("left bottom");
      expect(box).equals("left bottom");
    });

    it("should return left bottom from the top edge center", () => {
      const hd = rayCastHD.getTargetEdgeTitle({
        dx: -0.6,
        dy: 0.8,
        targetLeft: 0,
        targetTop: 1080,
      });
      const tall = rayCastPotreyed.getTargetEdgeTitle({
        dx: -0.6,
        dy: 0.8,
        targetLeft: 0,
        targetTop: 2400,
      });
      const box = rayCastBox.getTargetEdgeTitle({
        dx: -0.6,
        dy: 0.8,
        targetLeft: 0,
        targetTop: 500,
      });

      expect(hd).equals("left bottom");
      expect(tall).equals("left bottom");
      expect(box).equals("left bottom");
    });

    it("should return right bottom from the top edge center", () => {
      const hd = rayCastHD.getTargetEdgeTitle({
        dx: 0.6,
        dy: 0.8,
        targetLeft: 1920,
        targetTop: 1080,
      });
      const tall = rayCastPotreyed.getTargetEdgeTitle({
        dx: 0.6,
        dy: 0.8,
        targetLeft: 1080,
        targetTop: 2400,
      });
      const box = rayCastBox.getTargetEdgeTitle({
        dx: 0.6,
        dy: 0.8,
        targetLeft: 500,
        targetTop: 500,
      });

      expect(hd).equals("right bottom");
      expect(tall).equals("right bottom");
      expect(box).equals("right bottom");
    });

    it("should return left top from the bottom edge center", () => {
      const hd = rayCastHD.getTargetEdgeTitle({
        dx: -0.6,
        dy: -0.8,
        targetLeft: 0,
        targetTop: 0,
      });
      const tall = rayCastPotreyed.getTargetEdgeTitle({
        dx: -0.6,
        dy: -0.8,
        targetLeft: 0,
        targetTop: 0,
      });
      const box = rayCastBox.getTargetEdgeTitle({
        dx: -0.6,
        dy: -0.8,
        targetLeft: 0,
        targetTop: 0,
      });

      expect(hd).equals("left top");
      expect(tall).equals("left top");
      expect(box).equals("left top");
    });

    it("should return right top from the bottom edge center", () => {
      const hd = rayCastHD.getTargetEdgeTitle({
        dx: 0.6,
        dy: -0.8,
        targetLeft: 1920,
        targetTop: 0,
      });
      const tall = rayCastPotreyed.getTargetEdgeTitle({
        dx: 0.6,
        dy: -0.8,
        targetLeft: 1080,
        targetTop: 0,
      });
      const box = rayCastBox.getTargetEdgeTitle({
        dx: 0.6,
        dy: -0.8,
        targetLeft: 500,
        targetTop: 0,
      });

      expect(hd).equals("right top");
      expect(tall).equals("right top");
      expect(box).equals("right top");
    });
  });

  describe("invalid input", () => {
    describe("dx", () => {
      it("should throw a TypeError when it is missing", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dy: 0.6,
            targetLeft: 500,
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: "0.8",
            dy: 0.6,
            targetLeft: 500,
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for NaN", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: NaN,
            dy: 0.6,
            targetLeft: 500,
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for Infinity", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: Infinity,
            dy: 0.6,
            targetLeft: 500,
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });
    });

    describe("dy", () => {
      it("should throw a TypeError when it is missing", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            targetLeft: 500,
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            dy: "0.6",
            targetLeft: 500,
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for NaN", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            dy: NaN,
            targetLeft: 500,
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for Infinity", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            dy: Infinity,
            targetLeft: 500,
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });
    });

    describe("targetLeft", () => {
      it("should throw a TypeError when it is missing", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            dy: 0.6,
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            dy: 0.6,
            targetLeft: "500",
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for NaN", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            dy: 0.6,
            targetLeft: NaN,
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for Infinity", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            dy: 0.6,
            targetLeft: Infinity,
            targetTop: 300,
          });
        }).toThrow(TypeError);
      });
    });

    describe("targetTop", () => {
      it("should throw a TypeError when it is missing", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            dy: 0.6,
            targetLeft: 500,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            dy: 0.6,
            targetLeft: 500,
            targetTop: "300",
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for NaN", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            dy: 0.6,
            targetLeft: 500,
            targetTop: NaN,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for Infinity", () => {
        expect(() => {
          rayCastBox.getTargetEdgeTitle({
            dx: 0.8,
            dy: 0.6,
            targetLeft: 500,
            targetTop: Infinity,
          });
        }).toThrow(TypeError);
      });
    });
  });
});

describe("rayCast.getFinalPositions", () => {
  const rayCastHD = getClass(1080, 1920);
  const rayCastPortrait = getClass(2400, 1080);
  const rayCastBox = getClass();

  describe("Corners", () => {
    describe("To adjacent corners", () => {
      it("should reach the top-right corner from the top-left corner (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 0,
          topPos: 0,
          dx: 1,
          dy: 0,
          steps: { stepsFromRight: 1920 },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the top-left corner (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 0,
          topPos: 0,
          dx: 1,
          dy: 0,
          steps: { stepsFromRight: 1080 },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the top-left corner (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 0,
          topPos: 0,
          dx: 1,
          dy: 0,
          steps: { stepsFromRight: 500 },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom-right corner from the top-right corner (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 1920,
          topPos: 0,
          dx: 0,
          dy: 1,
          steps: { stepsFromBottom: 1080 },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-right corner from the top-right corner (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 1080,
          topPos: 0,
          dx: 0,
          dy: 1,
          steps: { stepsFromBottom: 2400 },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-right corner from the top-right corner (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 500,
          topPos: 0,
          dx: 0,
          dy: 1,
          steps: { stepsFromBottom: 500 },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the bottom-left corner from the bottom-right corner (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 1920,
          topPos: 1080,
          dx: -1,
          dy: 0,
          steps: { stepsFromLeft: 1920 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-left corner from the bottom-right corner (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 1080,
          topPos: 2400,
          dx: -1,
          dy: 0,
          steps: { stepsFromLeft: 1080 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-left corner from the bottom-right corner (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 500,
          topPos: 500,
          dx: -1,
          dy: 0,
          steps: { stepsFromLeft: 500 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the top-left corner from the bottom-left corner (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 0,
          topPos: 1080,
          dx: 0,
          dy: -1,
          steps: { stepsFromTop: 1080 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom-left corner (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 0,
          topPos: 2400,
          dx: 0,
          dy: -1,
          steps: { stepsFromTop: 2400 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom-left corner (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 0,
          topPos: 500,
          dx: 0,
          dy: -1,
          steps: { stepsFromTop: 500 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });
    });

    describe("To opposite corners", () => {
      it("should reach the bottom-right corner from the top-left corner (HD 1920x1080)", () => {
        const angle = Math.atan2(1080, 1920);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 0,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 0) / dx,
            stepsFromBottom: (1080 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-right corner from the top-left corner (portrait 1080x2400)", () => {
        const angle = Math.atan2(2400, 1080);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 0,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 0) / dx,
            stepsFromBottom: (2400 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-right corner from the top-left corner (box 500x500)", () => {
        const angle = Math.atan2(500, 500);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 0,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 0) / dx,
            stepsFromBottom: (500 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the bottom-left corner from the top-right corner (HD 1920x1080)", () => {
        const angle = Math.atan2(1080, -1920);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 1920,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1920) / dx,
            stepsFromBottom: (1080 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-left corner from the top-right corner (portrait 1080x2400)", () => {
        const angle = Math.atan2(2400, -1080);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 1080,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1080) / dx,
            stepsFromBottom: (2400 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-left corner from the top-right corner (box 500x500)", () => {
        const angle = Math.atan2(500, -500);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 500,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 500) / dx,
            stepsFromBottom: (500 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the top-left corner from the bottom-right corner (HD 1920x1080)", () => {
        const angle = Math.atan2(-1080, -1920);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 1920,
          topPos: 1080,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1920) / dx,
            stepsFromTop: (0 - 1080) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom-right corner (portrait 1080x2400)", () => {
        const angle = Math.atan2(-2400, -1080);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 1080,
          topPos: 2400,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1080) / dx,
            stepsFromTop: (0 - 2400) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom-right corner (box 500x500)", () => {
        const angle = Math.atan2(-500, -500);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 500,
          topPos: 500,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 500) / dx,
            stepsFromTop: (0 - 500) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom-left corner (HD 1920x1080)", () => {
        const angle = Math.atan2(-1080, 1920);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 0,
          topPos: 1080,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 0) / dx,
            stepsFromTop: (0 - 1080) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom-left corner (portrait 1080x2400)", () => {
        const angle = Math.atan2(-2400, 1080);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 0,
          topPos: 2400,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 0) / dx,
            stepsFromTop: (0 - 2400) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom-left corner (box 500x500)", () => {
        const angle = Math.atan2(-500, 500);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 0,
          topPos: 500,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 0) / dx,
            stepsFromTop: (0 - 500) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });
    });
  });

  describe("Edge center", () => {
    describe("To the opposite edge on same axis", () => {
      it("should reach the right edge from the left edge center (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 0,
          topPos: 540,
          dx: 1,
          dy: 0,
          steps: { stepsFromRight: 1920 },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the right edge from the left edge center (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 0,
          topPos: 1200,
          dx: 1,
          dy: 0,
          steps: { stepsFromRight: 1080 },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the right edge from the left edge center (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 0,
          topPos: 250,
          dx: 1,
          dy: 0,
          steps: { stepsFromRight: 500 },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the bottom edge from the top edge center (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 0,
          dx: 0,
          dy: 1,
          steps: { stepsFromBottom: 1080 },
        });

        expect(targetLeft).toBeCloseTo(960, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom edge from the top edge center (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 0,
          dx: 0,
          dy: 1,
          steps: { stepsFromBottom: 2400 },
        });

        expect(targetLeft).toBeCloseTo(540, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom edge from the top edge center (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 0,
          dx: 0,
          dy: 1,
          steps: { stepsFromBottom: 500 },
        });

        expect(targetLeft).toBeCloseTo(250, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the left edge from the right edge center (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 1920,
          topPos: 540,
          dx: -1,
          dy: 0,
          steps: { stepsFromLeft: 1920 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the left edge from the right edge center (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 1080,
          topPos: 1200,
          dx: -1,
          dy: 0,
          steps: { stepsFromLeft: 1080 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the left edge from the right edge center (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 500,
          topPos: 250,
          dx: -1,
          dy: 0,
          steps: { stepsFromLeft: 500 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the top edge from the bottom edge center (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 1080,
          dx: 0,
          dy: -1,
          steps: { stepsFromTop: 1080 },
        });

        expect(targetLeft).toBeCloseTo(960, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top edge from the bottom edge center (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 2400,
          dx: 0,
          dy: -1,
          steps: { stepsFromTop: 2400 },
        });

        expect(targetLeft).toBeCloseTo(540, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top edge from the bottom edge center (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 500,
          dx: 0,
          dy: -1,
          steps: { stepsFromTop: 500 },
        });

        expect(targetLeft).toBeCloseTo(250, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });
    });

    describe("To opposite edges on other axis", () => {
      it("should reach the top center from the left edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(-540, 960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 0,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 0) / dx,
            stepsFromTop: (0 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(960, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top center from the left edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(-1200, 540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 0,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 0) / dx,
            stepsFromTop: (0 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(540, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top center from the left edge center (box 500x500)", () => {
        const angle = Math.atan2(-250, 250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 0,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 0) / dx,
            stepsFromTop: (0 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(250, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom center from the left edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(540, 960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 0,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 0) / dx,
            stepsFromBottom: (1080 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(960, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom center from the left edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(1200, 540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 0,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 0) / dx,
            stepsFromBottom: (2400 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(540, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom center from the left edge center (box 500x500)", () => {
        const angle = Math.atan2(250, 250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 0,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 0) / dx,
            stepsFromBottom: (500 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(250, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the top center from the right edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(-540, -960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 1920,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1920) / dx,
            stepsFromTop: (0 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(960, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top center from the right edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(-1200, -540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 1080,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1080) / dx,
            stepsFromTop: (0 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(540, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top center from the right edge center (box 500x500)", () => {
        const angle = Math.atan2(-250, -250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 500,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 500) / dx,
            stepsFromTop: (0 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(250, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom center from the right edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(540, -960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 1920,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1920) / dx,
            stepsFromBottom: (1080 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(960, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom center from the right edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(1200, -540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 1080,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1080) / dx,
            stepsFromBottom: (2400 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(540, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom center from the right edge center (box 500x500)", () => {
        const angle = Math.atan2(250, -250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 500,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 500) / dx,
            stepsFromBottom: (500 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(250, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the left center from the top edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(540, -960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 960) / dx,
            stepsFromBottom: (1080 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the left center from the top edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(1200, -540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 540) / dx,
            stepsFromBottom: (2400 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the left center from the top edge center (box 500x500)", () => {
        const angle = Math.atan2(250, -250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 250) / dx,
            stepsFromBottom: (500 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the right center from the top edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(540, 960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 960) / dx,
            stepsFromBottom: (1080 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the right center from the top edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(1200, 540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 540) / dx,
            stepsFromBottom: (2400 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the right center from the top edge center (box 500x500)", () => {
        const angle = Math.atan2(250, 250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 250) / dx,
            stepsFromBottom: (500 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the left center from the bottom edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(-540, -960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 1080,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 960) / dx,
            stepsFromTop: (0 - 1080) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the left center from the bottom edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(-1200, -540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 2400,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 540) / dx,
            stepsFromTop: (0 - 2400) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the left center from the bottom edge center (box 500x500)", () => {
        const angle = Math.atan2(-250, -250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 500,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 250) / dx,
            stepsFromTop: (0 - 500) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the right center from the bottom edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(-540, 960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 1080,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 960) / dx,
            stepsFromTop: (0 - 1080) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the right center from the bottom edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(-1200, 540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 2400,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 540) / dx,
            stepsFromTop: (0 - 2400) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the right center from the bottom edge center (box 500x500)", () => {
        const angle = Math.atan2(-250, 250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 500,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 250) / dx,
            stepsFromTop: (0 - 500) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(250, 3);
      });
    });

    describe("To opposite edge corners", () => {
      it("should reach the top-right corner from the left edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(-540, 1920);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 0,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 0) / dx,
            stepsFromTop: (0 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the left edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(-1200, 1080);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 0,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 0) / dx,
            stepsFromTop: (0 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the left edge center (box 500x500)", () => {
        const angle = Math.atan2(-250, 500);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 0,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 0) / dx,
            stepsFromTop: (0 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom-right corner from the left edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(540, 1920);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 0,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 0) / dx,
            stepsFromBottom: (1080 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-right corner from the left edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(1200, 1080);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 0,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 0) / dx,
            stepsFromBottom: (2400 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-right corner from the left edge center (box 500x500)", () => {
        const angle = Math.atan2(250, 500);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 0,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 0) / dx,
            stepsFromBottom: (500 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the top-left corner from the right edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(-540, -1920);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 1920,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1920) / dx,
            stepsFromTop: (0 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the right edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(-1200, -1080);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 1080,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1080) / dx,
            stepsFromTop: (0 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the right edge center (box 500x500)", () => {
        const angle = Math.atan2(-250, -500);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 500,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 500) / dx,
            stepsFromTop: (0 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom-left corner from the right edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(540, -1920);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 1920,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1920) / dx,
            stepsFromBottom: (1080 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-left corner from the right edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(1200, -1080);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 1080,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 1080) / dx,
            stepsFromBottom: (2400 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-left corner from the right edge center (box 500x500)", () => {
        const angle = Math.atan2(250, -500);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 500,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 500) / dx,
            stepsFromBottom: (500 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the bottom-left corner from the top edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(1080, -960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 960) / dx,
            stepsFromBottom: (1080 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-left corner from the top edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(2400, -540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 540) / dx,
            stepsFromBottom: (2400 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-left corner from the top edge center (box 500x500)", () => {
        const angle = Math.atan2(500, -250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 250) / dx,
            stepsFromBottom: (500 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the bottom-right corner from the top edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(1080, 960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 960) / dx,
            stepsFromBottom: (1080 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-right corner from the top edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(2400, 540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 540) / dx,
            stepsFromBottom: (2400 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-right corner from the top edge center (box 500x500)", () => {
        const angle = Math.atan2(500, 250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 0,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 250) / dx,
            stepsFromBottom: (500 - 0) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the top-left corner from the bottom edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(-1080, -960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 1080,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 960) / dx,
            stepsFromTop: (0 - 1080) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(-2400, -540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 2400,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 540) / dx,
            stepsFromTop: (0 - 2400) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom edge center (box 500x500)", () => {
        const angle = Math.atan2(-500, -250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 500,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 250) / dx,
            stepsFromTop: (0 - 500) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom edge center (HD 1920x1080)", () => {
        const angle = Math.atan2(-1080, 960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 1080,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 960) / dx,
            stepsFromTop: (0 - 1080) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom edge center (portrait 1080x2400)", () => {
        const angle = Math.atan2(-2400, 540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 2400,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 540) / dx,
            stepsFromTop: (0 - 2400) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom edge center (box 500x500)", () => {
        const angle = Math.atan2(-500, 250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 500,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 250) / dx,
            stepsFromTop: (0 - 500) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });
    });
  });

  describe("Center", () => {
    describe("To opposite edges", () => {
      it("should reach the top edge (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 540,
          dx: 0,
          dy: -1,
          steps: { stepsFromTop: 540 },
        });

        expect(targetLeft).toBeCloseTo(960, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top edge (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 1200,
          dx: 0,
          dy: -1,
          steps: { stepsFromTop: 1200 },
        });

        expect(targetLeft).toBeCloseTo(540, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top edge (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 250,
          dx: 0,
          dy: -1,
          steps: { stepsFromTop: 250 },
        });

        expect(targetLeft).toBeCloseTo(250, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the left edge (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 540,
          dx: -1,
          dy: 0,
          steps: { stepsFromLeft: 960 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the left edge (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 1200,
          dx: -1,
          dy: 0,
          steps: { stepsFromLeft: 540 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the left edge (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 250,
          dx: -1,
          dy: 0,
          steps: { stepsFromLeft: 250 },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the right edge (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 540,
          dx: 1,
          dy: 0,
          steps: { stepsFromRight: 960 },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the right edge (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 1200,
          dx: 1,
          dy: 0,
          steps: { stepsFromRight: 540 },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the right edge (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 250,
          dx: 1,
          dy: 0,
          steps: { stepsFromRight: 250 },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the bottom edge (HD 1920x1080)", () => {
        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 540,
          dx: 0,
          dy: 1,
          steps: { stepsFromBottom: 540 },
        });

        expect(targetLeft).toBeCloseTo(960, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom edge (portrait 1080x2400)", () => {
        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 1200,
          dx: 0,
          dy: 1,
          steps: { stepsFromBottom: 1200 },
        });

        expect(targetLeft).toBeCloseTo(540, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom edge (box 500x500)", () => {
        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 250,
          dx: 0,
          dy: 1,
          steps: { stepsFromBottom: 250 },
        });

        expect(targetLeft).toBeCloseTo(250, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });
    });

    describe("To corners", () => {
      it("should reach the top-left corner (HD 1920x1080)", () => {
        const angle = Math.atan2(-540, -960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 960) / dx,
            stepsFromTop: (0 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner (portrait 1080x2400)", () => {
        const angle = Math.atan2(-1200, -540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 540) / dx,
            stepsFromTop: (0 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner (box 500x500)", () => {
        const angle = Math.atan2(-250, -250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 250) / dx,
            stepsFromTop: (0 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner (HD 1920x1080)", () => {
        const angle = Math.atan2(-540, 960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 960) / dx,
            stepsFromTop: (0 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner (portrait 1080x2400)", () => {
        const angle = Math.atan2(-1200, 540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 540) / dx,
            stepsFromTop: (0 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner (box 500x500)", () => {
        const angle = Math.atan2(-250, 250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 250) / dx,
            stepsFromTop: (0 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom-left corner (HD 1920x1080)", () => {
        const angle = Math.atan2(540, -960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 960) / dx,
            stepsFromBottom: (1080 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-left corner (portrait 1080x2400)", () => {
        const angle = Math.atan2(1200, -540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 540) / dx,
            stepsFromBottom: (2400 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-left corner (box 500x500)", () => {
        const angle = Math.atan2(250, -250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromLeft: (0 - 250) / dx,
            stepsFromBottom: (500 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(0, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the bottom-right corner (HD 1920x1080)", () => {
        const angle = Math.atan2(540, 960);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
          leftPos: 960,
          topPos: 540,
          dx,
          dy,
          steps: {
            stepsFromRight: (1920 - 960) / dx,
            stepsFromBottom: (1080 - 540) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1920, 3);
        expect(targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-right corner (portrait 1080x2400)", () => {
        const angle = Math.atan2(1200, 540);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
          leftPos: 540,
          topPos: 1200,
          dx,
          dy,
          steps: {
            stepsFromRight: (1080 - 540) / dx,
            stepsFromBottom: (2400 - 1200) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(1080, 3);
        expect(targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-right corner (box 500x500)", () => {
        const angle = Math.atan2(250, 250);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
          leftPos: 250,
          topPos: 250,
          dx,
          dy,
          steps: {
            stepsFromRight: (500 - 250) / dx,
            stepsFromBottom: (500 - 250) / dy,
          },
        });

        expect(targetLeft).toBeCloseTo(500, 3);
        expect(targetTop).toBeCloseTo(500, 3);
      });
    });
  });

  describe("Odd positions", () => {
    describe("sitting at the target coordinate", () => {
      describe("edges", () => {
        it("should stay on the top edge when facing up (HD 1920x1080)", () => {
          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 480,
            topPos: 0,
            dx: 0,
            dy: -1,
            steps: { stepsFromTop: 0 },
          });

          expect(targetLeft).toBeCloseTo(480, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top edge when facing up (portrait 1080x2400)", () => {
          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 270,
            topPos: 0,
            dx: 0,
            dy: -1,
            steps: { stepsFromTop: 0 },
          });

          expect(targetLeft).toBeCloseTo(270, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top edge when facing up (box 500x500)", () => {
          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 125,
            topPos: 0,
            dx: 0,
            dy: -1,
            steps: { stepsFromTop: 0 },
          });

          expect(targetLeft).toBeCloseTo(125, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the right edge when facing right (HD 1920x1080)", () => {
          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 1920,
            topPos: 270,
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 0 },
          });

          expect(targetLeft).toBeCloseTo(1920, 3);
          expect(targetTop).toBeCloseTo(270, 3);
        });

        it("should stay on the right edge when facing right (portrait 1080x2400)", () => {
          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 1080,
            topPos: 600,
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 0 },
          });

          expect(targetLeft).toBeCloseTo(1080, 3);
          expect(targetTop).toBeCloseTo(600, 3);
        });

        it("should stay on the right edge when facing right (box 500x500)", () => {
          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 500,
            topPos: 125,
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 0 },
          });

          expect(targetLeft).toBeCloseTo(500, 3);
          expect(targetTop).toBeCloseTo(125, 3);
        });

        it("should stay on the bottom edge when facing down (HD 1920x1080)", () => {
          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 480,
            topPos: 1080,
            dx: 0,
            dy: 1,
            steps: { stepsFromBottom: 0 },
          });

          expect(targetLeft).toBeCloseTo(480, 3);
          expect(targetTop).toBeCloseTo(1080, 3);
        });

        it("should stay on the bottom edge when facing down (portrait 1080x2400)", () => {
          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 270,
            topPos: 2400,
            dx: 0,
            dy: 1,
            steps: { stepsFromBottom: 0 },
          });

          expect(targetLeft).toBeCloseTo(270, 3);
          expect(targetTop).toBeCloseTo(2400, 3);
        });

        it("should stay on the bottom edge when facing down (box 500x500)", () => {
          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 125,
            topPos: 500,
            dx: 0,
            dy: 1,
            steps: { stepsFromBottom: 0 },
          });

          expect(targetLeft).toBeCloseTo(125, 3);
          expect(targetTop).toBeCloseTo(500, 3);
        });

        it("should stay on the left edge when facing left (HD 1920x1080)", () => {
          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 0,
            topPos: 270,
            dx: -1,
            dy: 0,
            steps: { stepsFromLeft: 0 },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(270, 3);
        });

        it("should stay on the left edge when facing left (portrait 1080x2400)", () => {
          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 0,
            topPos: 600,
            dx: -1,
            dy: 0,
            steps: { stepsFromLeft: 0 },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(600, 3);
        });

        it("should stay on the left edge when facing left (box 500x500)", () => {
          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 0,
            topPos: 125,
            dx: -1,
            dy: 0,
            steps: { stepsFromLeft: 0 },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(125, 3);
        });
      });

      describe("corners", () => {
        it("should stay on the top-left corner when facing out of it (HD 1920x1080)", () => {
          const angle = Math.atan2(-1, -1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 0,
            topPos: 0,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 0) / dx,
              stepsFromTop: (0 - 0) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top-left corner when facing out of it (portrait 1080x2400)", () => {
          const angle = Math.atan2(-1, -1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 0,
            topPos: 0,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 0) / dx,
              stepsFromTop: (0 - 0) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top-left corner when facing out of it (box 500x500)", () => {
          const angle = Math.atan2(-1, -1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 0,
            topPos: 0,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 0) / dx,
              stepsFromTop: (0 - 0) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top-right corner when facing out of it (HD 1920x1080)", () => {
          const angle = Math.atan2(-1, 1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 1920,
            topPos: 0,
            dx,
            dy,
            steps: {
              stepsFromRight: (1920 - 1920) / dx,
              stepsFromTop: (0 - 0) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(1920, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top-right corner when facing out of it (portrait 1080x2400)", () => {
          const angle = Math.atan2(-1, 1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 1080,
            topPos: 0,
            dx,
            dy,
            steps: {
              stepsFromRight: (1080 - 1080) / dx,
              stepsFromTop: (0 - 0) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(1080, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top-right corner when facing out of it (box 500x500)", () => {
          const angle = Math.atan2(-1, 1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 500,
            topPos: 0,
            dx,
            dy,
            steps: {
              stepsFromRight: (500 - 500) / dx,
              stepsFromTop: (0 - 0) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(500, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the bottom-left corner when facing out of it (HD 1920x1080)", () => {
          const angle = Math.atan2(1, -1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 0,
            topPos: 1080,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 0) / dx,
              stepsFromBottom: (1080 - 1080) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(1080, 3);
        });

        it("should stay on the bottom-left corner when facing out of it (portrait 1080x2400)", () => {
          const angle = Math.atan2(1, -1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 0,
            topPos: 2400,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 0) / dx,
              stepsFromBottom: (2400 - 2400) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(2400, 3);
        });

        it("should stay on the bottom-left corner when facing out of it (box 500x500)", () => {
          const angle = Math.atan2(1, -1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 0,
            topPos: 500,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 0) / dx,
              stepsFromBottom: (500 - 500) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(500, 3);
        });

        it("should stay on the bottom-right corner when facing out of it (HD 1920x1080)", () => {
          const angle = Math.atan2(1, 1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 1920,
            topPos: 1080,
            dx,
            dy,
            steps: {
              stepsFromRight: (1920 - 1920) / dx,
              stepsFromBottom: (1080 - 1080) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(1920, 3);
          expect(targetTop).toBeCloseTo(1080, 3);
        });

        it("should stay on the bottom-right corner when facing out of it (portrait 1080x2400)", () => {
          const angle = Math.atan2(1, 1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 1080,
            topPos: 2400,
            dx,
            dy,
            steps: {
              stepsFromRight: (1080 - 1080) / dx,
              stepsFromBottom: (2400 - 2400) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(1080, 3);
          expect(targetTop).toBeCloseTo(2400, 3);
        });

        it("should stay on the bottom-right corner when facing out of it (box 500x500)", () => {
          const angle = Math.atan2(1, 1);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 500,
            topPos: 500,
            dx,
            dy,
            steps: {
              stepsFromRight: (500 - 500) / dx,
              stepsFromBottom: (500 - 500) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(500, 3);
          expect(targetTop).toBeCloseTo(500, 3);
        });
      });
    });

    describe("sitting closer to the opposite wall than the facing wall", () => {
      describe("edges", () => {
        it("should reach the top edge from near the bottom edge (HD 1920x1080)", () => {
          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 300,
            topPos: 980,
            dx: 0,
            dy: -1,
            steps: { stepsFromTop: 980 },
          });

          expect(targetLeft).toBeCloseTo(300, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top edge from near the bottom edge (portrait 1080x2400)", () => {
          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 300,
            topPos: 2300,
            dx: 0,
            dy: -1,
            steps: { stepsFromTop: 2300 },
          });

          expect(targetLeft).toBeCloseTo(300, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top edge from near the bottom edge (box 500x500)", () => {
          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 300,
            topPos: 400,
            dx: 0,
            dy: -1,
            steps: { stepsFromTop: 400 },
          });

          expect(targetLeft).toBeCloseTo(300, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the right edge from near the left edge (HD 1920x1080)", () => {
          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 100,
            topPos: 300,
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 1820 },
          });

          expect(targetLeft).toBeCloseTo(1920, 3);
          expect(targetTop).toBeCloseTo(300, 3);
        });

        it("should reach the right edge from near the left edge (portrait 1080x2400)", () => {
          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 100,
            topPos: 300,
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 980 },
          });

          expect(targetLeft).toBeCloseTo(1080, 3);
          expect(targetTop).toBeCloseTo(300, 3);
        });

        it("should reach the right edge from near the left edge (box 500x500)", () => {
          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 100,
            topPos: 300,
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 400 },
          });

          expect(targetLeft).toBeCloseTo(500, 3);
          expect(targetTop).toBeCloseTo(300, 3);
        });

        it("should reach the bottom edge from near the top edge (HD 1920x1080)", () => {
          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 300,
            topPos: 100,
            dx: 0,
            dy: 1,
            steps: { stepsFromBottom: 980 },
          });

          expect(targetLeft).toBeCloseTo(300, 3);
          expect(targetTop).toBeCloseTo(1080, 3);
        });

        it("should reach the bottom edge from near the top edge (portrait 1080x2400)", () => {
          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 300,
            topPos: 100,
            dx: 0,
            dy: 1,
            steps: { stepsFromBottom: 2300 },
          });

          expect(targetLeft).toBeCloseTo(300, 3);
          expect(targetTop).toBeCloseTo(2400, 3);
        });

        it("should reach the bottom edge from near the top edge (box 500x500)", () => {
          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 300,
            topPos: 100,
            dx: 0,
            dy: 1,
            steps: { stepsFromBottom: 400 },
          });

          expect(targetLeft).toBeCloseTo(300, 3);
          expect(targetTop).toBeCloseTo(500, 3);
        });

        it("should reach the left edge from near the right edge (HD 1920x1080)", () => {
          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 1820,
            topPos: 300,
            dx: -1,
            dy: 0,
            steps: { stepsFromLeft: 1820 },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(300, 3);
        });

        it("should reach the left edge from near the right edge (portrait 1080x2400)", () => {
          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 980,
            topPos: 300,
            dx: -1,
            dy: 0,
            steps: { stepsFromLeft: 980 },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(300, 3);
        });

        it("should reach the left edge from near the right edge (box 500x500)", () => {
          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 400,
            topPos: 300,
            dx: -1,
            dy: 0,
            steps: { stepsFromLeft: 400 },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(300, 3);
        });
      });

      describe("corners", () => {
        it("should reach the top-left corner from near the bottom-right corner (HD 1920x1080)", () => {
          const angle = Math.atan2(-980, -1820);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 1820,
            topPos: 980,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 1820) / dx,
              stepsFromTop: (0 - 980) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top-left corner from near the bottom-right corner (portrait 1080x2400)", () => {
          const angle = Math.atan2(-2300, -980);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 980,
            topPos: 2300,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 980) / dx,
              stepsFromTop: (0 - 2300) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top-left corner from near the bottom-right corner (box 500x500)", () => {
          const angle = Math.atan2(-400, -400);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 400,
            topPos: 400,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 400) / dx,
              stepsFromTop: (0 - 400) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top-right corner from near the bottom-left corner (HD 1920x1080)", () => {
          const angle = Math.atan2(-980, 1820);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 100,
            topPos: 980,
            dx,
            dy,
            steps: {
              stepsFromRight: (1920 - 100) / dx,
              stepsFromTop: (0 - 980) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(1920, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top-right corner from near the bottom-left corner (portrait 1080x2400)", () => {
          const angle = Math.atan2(-2300, 980);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 100,
            topPos: 2300,
            dx,
            dy,
            steps: {
              stepsFromRight: (1080 - 100) / dx,
              stepsFromTop: (0 - 2300) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(1080, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top-right corner from near the bottom-left corner (box 500x500)", () => {
          const angle = Math.atan2(-400, 400);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 100,
            topPos: 400,
            dx,
            dy,
            steps: {
              stepsFromRight: (500 - 100) / dx,
              stepsFromTop: (0 - 400) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(500, 3);
          expect(targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the bottom-left corner from near the top-right corner (HD 1920x1080)", () => {
          const angle = Math.atan2(980, -1820);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 1820,
            topPos: 100,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 1820) / dx,
              stepsFromBottom: (1080 - 100) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(1080, 3);
        });

        it("should reach the bottom-left corner from near the top-right corner (portrait 1080x2400)", () => {
          const angle = Math.atan2(2300, -980);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 980,
            topPos: 100,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 980) / dx,
              stepsFromBottom: (2400 - 100) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(2400, 3);
        });

        it("should reach the bottom-left corner from near the top-right corner (box 500x500)", () => {
          const angle = Math.atan2(400, -400);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 400,
            topPos: 100,
            dx,
            dy,
            steps: {
              stepsFromLeft: (0 - 400) / dx,
              stepsFromBottom: (500 - 100) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(0, 3);
          expect(targetTop).toBeCloseTo(500, 3);
        });

        it("should reach the bottom-right corner from near the top-left corner (HD 1920x1080)", () => {
          const angle = Math.atan2(980, 1820);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastHD.getFinalPositions({
            leftPos: 100,
            topPos: 100,
            dx,
            dy,
            steps: {
              stepsFromRight: (1920 - 100) / dx,
              stepsFromBottom: (1080 - 100) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(1920, 3);
          expect(targetTop).toBeCloseTo(1080, 3);
        });

        it("should reach the bottom-right corner from near the top-left corner (portrait 1080x2400)", () => {
          const angle = Math.atan2(2300, 980);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastPortrait.getFinalPositions({
            leftPos: 100,
            topPos: 100,
            dx,
            dy,
            steps: {
              stepsFromRight: (1080 - 100) / dx,
              stepsFromBottom: (2400 - 100) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(1080, 3);
          expect(targetTop).toBeCloseTo(2400, 3);
        });

        it("should reach the bottom-right corner from near the top-left corner (box 500x500)", () => {
          const angle = Math.atan2(400, 400);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);

          const { targetLeft, targetTop } = rayCastBox.getFinalPositions({
            leftPos: 100,
            topPos: 100,
            dx,
            dy,
            steps: {
              stepsFromRight: (500 - 100) / dx,
              stepsFromBottom: (500 - 100) / dy,
            },
          });

          expect(targetLeft).toBeCloseTo(500, 3);
          expect(targetTop).toBeCloseTo(500, 3);
        });
      });
    });
  });

  describe("Invalid inputs", () => {
    describe("leftPos", () => {
      it("should throw a TypeError when it is missing", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: undefined,
            topPos: 250,
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: "250",
            topPos: 250,
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for null", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: null,
            topPos: 250,
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });
    });

    describe("topPos", () => {
      it("should throw a TypeError when it is missing", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: undefined,
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: "250",
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for null", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: null,
            dx: 1,
            dy: 0,
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });
    });

    describe("dx", () => {
      it("should throw a TypeError when it is missing", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: 250,
            dx: undefined,
            dy: 0,
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: 250,
            dx: "1",
            dy: 0,
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for null", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: 250,
            dx: null,
            dy: 0,
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });
    });

    describe("dy", () => {
      it("should throw a TypeError when it is missing", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: 250,
            dx: 1,
            dy: undefined,
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: 250,
            dx: 1,
            dy: "0",
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for null", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: 250,
            dx: 1,
            dy: null,
            steps: { stepsFromRight: 250 },
          });
        }).toThrow(TypeError);
      });
    });

    describe("steps", () => {
      it("should throw a TypeError when it is missing", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: 250,
            dx: 1,
            dy: 0,
            steps: undefined,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: 250,
            dx: 1,
            dy: 0,
            steps: "250",
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a number", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: 250,
            dx: 1,
            dy: 0,
            steps: 250,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for null", () => {
        expect(() => {
          rayCastBox.getFinalPositions({
            leftPos: 250,
            topPos: 250,
            dx: 1,
            dy: 0,
            steps: null,
          });
        }).toThrow(TypeError);
      });
    });
  });
});

describe("RayCast.cast", () => {
  const rayCastHD = getClass(1080, 1920);
  const rayCastPortrait = getClass(2400, 1080);
  const rayCastBox = getClass();

  describe("Corners", () => {
    describe("To adjacent corners", () => {
      it("should reach the top-right corner from the top-left corner (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 0,
          y: 0,
          angle: 0,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the top-left corner (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 0,
          y: 0,
          angle: 0,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the top-left corner (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 0,
          y: 0,
          angle: 0,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom-right corner from the top-right corner (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 1920,
          y: 0,
          angle: 90,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-right corner from the top-right corner (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 1080,
          y: 0,
          angle: 90,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-right corner from the top-right corner (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 500,
          y: 0,
          angle: 90,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the bottom-left corner from the bottom-right corner (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 1920,
          y: 1080,
          angle: 180,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-left corner from the bottom-right corner (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 1080,
          y: 2400,
          angle: 180,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-left corner from the bottom-right corner (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 500,
          y: 500,
          angle: 180,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the top-left corner from the bottom-left corner (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 0,
          y: 1080,
          angle: 270,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom-left corner (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 0,
          y: 2400,
          angle: 270,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom-left corner (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 0,
          y: 500,
          angle: 270,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });
    });

    describe("To opposite corners", () => {
      it("should reach the bottom-right corner from the top-left corner (HD 1920x1080)", () => {
        const radians = Math.atan2(1080, 1920);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 0,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-right corner from the top-left corner (portrait 1080x2400)", () => {
        const radians = Math.atan2(2400, 1080);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 0,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-right corner from the top-left corner (box 500x500)", () => {
        const radians = Math.atan2(500, 500);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 0,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the bottom-left corner from the top-right corner (HD 1920x1080)", () => {
        const radians = Math.atan2(1080, -1920);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 1920,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-left corner from the top-right corner (portrait 1080x2400)", () => {
        const radians = Math.atan2(2400, -1080);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 1080,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-left corner from the top-right corner (box 500x500)", () => {
        const radians = Math.atan2(500, -500);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 500,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the top-left corner from the bottom-right corner (HD 1920x1080)", () => {
        const radians = Math.atan2(-1080, -1920);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 1920,
          y: 1080,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom-right corner (portrait 1080x2400)", () => {
        const radians = Math.atan2(-2400, -1080);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 1080,
          y: 2400,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom-right corner (box 500x500)", () => {
        const radians = Math.atan2(-500, -500);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 500,
          y: 500,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom-left corner (HD 1920x1080)", () => {
        const radians = Math.atan2(-1080, 1920);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 0,
          y: 1080,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom-left corner (portrait 1080x2400)", () => {
        const radians = Math.atan2(-2400, 1080);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 0,
          y: 2400,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom-left corner (box 500x500)", () => {
        const radians = Math.atan2(-500, 500);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 0,
          y: 500,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });
    });
  });

  describe("Edge center", () => {
    describe("To the opposite edge on same axis", () => {
      it("should reach the right edge from the left edge center (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 0,
          y: 540,
          angle: 0,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the right edge from the left edge center (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 0,
          y: 1200,
          angle: 0,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the right edge from the left edge center (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 0,
          y: 250,
          angle: 0,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the bottom edge from the top edge center (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 0,
          angle: 90,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(960, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom edge from the top edge center (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 0,
          angle: 90,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(540, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom edge from the top edge center (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 0,
          angle: 90,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(250, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the left edge from the right edge center (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 1920,
          y: 540,
          angle: 180,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the left edge from the right edge center (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 1080,
          y: 1200,
          angle: 180,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the left edge from the right edge center (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 500,
          y: 250,
          angle: 180,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the top edge from the bottom edge center (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 1080,
          angle: 270,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(960, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top edge from the bottom edge center (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 2400,
          angle: 270,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(540, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top edge from the bottom edge center (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 500,
          angle: 270,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(250, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });
    });

    describe("To opposite edges on other axis", () => {
      it("should reach the top center from the left edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(-540, 960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 0,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(960, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top center from the left edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(-1200, 540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 0,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(540, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top center from the left edge center (box 500x500)", () => {
        const radians = Math.atan2(-250, 250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 0,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(250, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom center from the left edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(540, 960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 0,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(960, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom center from the left edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(1200, 540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 0,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(540, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom center from the left edge center (box 500x500)", () => {
        const radians = Math.atan2(250, 250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 0,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(250, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the top center from the right edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(-540, -960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 1920,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(960, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top center from the right edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(-1200, -540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 1080,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(540, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top center from the right edge center (box 500x500)", () => {
        const radians = Math.atan2(-250, -250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 500,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(250, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom center from the right edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(540, -960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 1920,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(960, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom center from the right edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(1200, -540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 1080,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(540, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom center from the right edge center (box 500x500)", () => {
        const radians = Math.atan2(250, -250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 500,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(250, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the left center from the top edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(540, -960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the left center from the top edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(1200, -540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the left center from the top edge center (box 500x500)", () => {
        const radians = Math.atan2(250, -250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the right center from the top edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(540, 960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the right center from the top edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(1200, 540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the right center from the top edge center (box 500x500)", () => {
        const radians = Math.atan2(250, 250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the left center from the bottom edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(-540, -960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 1080,
          angle,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the left center from the bottom edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(-1200, -540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 2400,
          angle,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the left center from the bottom edge center (box 500x500)", () => {
        const radians = Math.atan2(-250, -250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 500,
          angle,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the right center from the bottom edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(-540, 960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 1080,
          angle,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the right center from the bottom edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(-1200, 540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 2400,
          angle,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the right center from the bottom edge center (box 500x500)", () => {
        const radians = Math.atan2(-250, 250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 500,
          angle,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(250, 3);
      });
    });

    describe("To opposite edge corners", () => {
      it("should reach the top-right corner from the left edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(-540, 1920);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 0,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the left edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(-1200, 1080);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 0,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the left edge center (box 500x500)", () => {
        const radians = Math.atan2(-250, 500);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 0,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom-right corner from the left edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(540, 1920);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 0,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-right corner from the left edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(1200, 1080);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 0,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-right corner from the left edge center (box 500x500)", () => {
        const radians = Math.atan2(250, 500);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 0,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the top-left corner from the right edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(-540, -1920);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 1920,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the right edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(-1200, -1080);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 1080,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the right edge center (box 500x500)", () => {
        const radians = Math.atan2(-250, -500);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 500,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom-left corner from the right edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(540, -1920);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 1920,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-left corner from the right edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(1200, -1080);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 1080,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-left corner from the right edge center (box 500x500)", () => {
        const radians = Math.atan2(250, -500);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 500,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the bottom-left corner from the top edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(1080, -960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-left corner from the top edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(2400, -540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-left corner from the top edge center (box 500x500)", () => {
        const radians = Math.atan2(500, -250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the bottom-right corner from the top edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(1080, 960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-right corner from the top edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(2400, 540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-right corner from the top edge center (box 500x500)", () => {
        const radians = Math.atan2(500, 250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 0,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the top-left corner from the bottom edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(-1080, -960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 1080,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(-2400, -540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 2400,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner from the bottom edge center (box 500x500)", () => {
        const radians = Math.atan2(-500, -250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 500,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom edge center (HD 1920x1080)", () => {
        const radians = Math.atan2(-1080, 960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 1080,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom edge center (portrait 1080x2400)", () => {
        const radians = Math.atan2(-2400, 540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 2400,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner from the bottom edge center (box 500x500)", () => {
        const radians = Math.atan2(-500, 250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 500,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });
    });
  });

  describe("Center", () => {
    describe("To opposite edges", () => {
      it("should reach the top edge (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 540,
          angle: 270,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(960, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top edge (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 1200,
          angle: 270,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(540, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top edge (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 250,
          angle: 270,
        });

        expect(targetEdgeTitle).toBe("top");
        expect(targetPos.targetLeft).toBeCloseTo(250, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the left edge (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 540,
          angle: 180,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the left edge (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 1200,
          angle: 180,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the left edge (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 250,
          angle: 180,
        });

        expect(targetEdgeTitle).toBe("left");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the right edge (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 540,
          angle: 0,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(540, 3);
      });

      it("should reach the right edge (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 1200,
          angle: 0,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(1200, 3);
      });

      it("should reach the right edge (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 250,
          angle: 0,
        });

        expect(targetEdgeTitle).toBe("right");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(250, 3);
      });

      it("should reach the bottom edge (HD 1920x1080)", () => {
        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 540,
          angle: 90,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(960, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom edge (portrait 1080x2400)", () => {
        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 1200,
          angle: 90,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(540, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom edge (box 500x500)", () => {
        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 250,
          angle: 90,
        });

        expect(targetEdgeTitle).toBe("bottom");
        expect(targetPos.targetLeft).toBeCloseTo(250, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });
    });

    describe("To corners", () => {
      it("should reach the top-left corner (HD 1920x1080)", () => {
        const radians = Math.atan2(-540, -960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner (portrait 1080x2400)", () => {
        const radians = Math.atan2(-1200, -540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-left corner (box 500x500)", () => {
        const radians = Math.atan2(-250, -250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("left top");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner (HD 1920x1080)", () => {
        const radians = Math.atan2(-540, 960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner (portrait 1080x2400)", () => {
        const radians = Math.atan2(-1200, 540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the top-right corner (box 500x500)", () => {
        const radians = Math.atan2(-250, 250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("right top");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(0, 3);
      });

      it("should reach the bottom-left corner (HD 1920x1080)", () => {
        const radians = Math.atan2(540, -960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-left corner (portrait 1080x2400)", () => {
        const radians = Math.atan2(1200, -540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-left corner (box 500x500)", () => {
        const radians = Math.atan2(250, -250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("left bottom");
        expect(targetPos.targetLeft).toBeCloseTo(0, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });

      it("should reach the bottom-right corner (HD 1920x1080)", () => {
        const radians = Math.atan2(540, 960);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastHD.cast({
          x: 960,
          y: 540,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
        expect(targetPos.targetTop).toBeCloseTo(1080, 3);
      });

      it("should reach the bottom-right corner (portrait 1080x2400)", () => {
        const radians = Math.atan2(1200, 540);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
          x: 540,
          y: 1200,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
        expect(targetPos.targetTop).toBeCloseTo(2400, 3);
      });

      it("should reach the bottom-right corner (box 500x500)", () => {
        const radians = Math.atan2(250, 250);
        const angle = ((radians * 180) / Math.PI + 360) % 360;

        const { targetEdgeTitle, targetPos } = rayCastBox.cast({
          x: 250,
          y: 250,
          angle,
        });

        expect(targetEdgeTitle).toBe("right bottom");
        expect(targetPos.targetLeft).toBeCloseTo(500, 3);
        expect(targetPos.targetTop).toBeCloseTo(500, 3);
      });
    });
  });

  describe("Odd positions", () => {
    describe("sitting at the target coordinate", () => {
      describe("edges", () => {
        it("should stay on the top edge when facing up (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 480,
            y: 0,
            angle: 270,
          });

          expect(targetEdgeTitle).toBe("top");
          expect(targetPos.targetLeft).toBeCloseTo(480, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top edge when facing up (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 270,
            y: 0,
            angle: 270,
          });

          expect(targetEdgeTitle).toBe("top");
          expect(targetPos.targetLeft).toBeCloseTo(270, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top edge when facing up (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 125,
            y: 0,
            angle: 270,
          });

          expect(targetEdgeTitle).toBe("top");
          expect(targetPos.targetLeft).toBeCloseTo(125, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the right edge when facing right (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 1920,
            y: 270,
            angle: 0,
          });

          expect(targetEdgeTitle).toBe("right");
          expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
          expect(targetPos.targetTop).toBeCloseTo(270, 3);
        });

        it("should stay on the right edge when facing right (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 1080,
            y: 600,
            angle: 0,
          });

          expect(targetEdgeTitle).toBe("right");
          expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
          expect(targetPos.targetTop).toBeCloseTo(600, 3);
        });

        it("should stay on the right edge when facing right (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 500,
            y: 125,
            angle: 0,
          });

          expect(targetEdgeTitle).toBe("right");
          expect(targetPos.targetLeft).toBeCloseTo(500, 3);
          expect(targetPos.targetTop).toBeCloseTo(125, 3);
        });

        it("should stay on the bottom edge when facing down (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 480,
            y: 1080,
            angle: 90,
          });

          expect(targetEdgeTitle).toBe("bottom");
          expect(targetPos.targetLeft).toBeCloseTo(480, 3);
          expect(targetPos.targetTop).toBeCloseTo(1080, 3);
        });

        it("should stay on the bottom edge when facing down (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 270,
            y: 2400,
            angle: 90,
          });

          expect(targetEdgeTitle).toBe("bottom");
          expect(targetPos.targetLeft).toBeCloseTo(270, 3);
          expect(targetPos.targetTop).toBeCloseTo(2400, 3);
        });

        it("should stay on the bottom edge when facing down (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 125,
            y: 500,
            angle: 90,
          });

          expect(targetEdgeTitle).toBe("bottom");
          expect(targetPos.targetLeft).toBeCloseTo(125, 3);
          expect(targetPos.targetTop).toBeCloseTo(500, 3);
        });

        it("should stay on the left edge when facing left (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 0,
            y: 270,
            angle: 180,
          });

          expect(targetEdgeTitle).toBe("left");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(270, 3);
        });

        it("should stay on the left edge when facing left (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 0,
            y: 600,
            angle: 180,
          });

          expect(targetEdgeTitle).toBe("left");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(600, 3);
        });

        it("should stay on the left edge when facing left (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 0,
            y: 125,
            angle: 180,
          });

          expect(targetEdgeTitle).toBe("left");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(125, 3);
        });
      });

      describe("corners", () => {
        it("should stay on the top-left corner when facing out of it (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 0,
            y: 0,
            angle: 225,
          });

          expect(targetEdgeTitle).toBe("left top");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top-left corner when facing out of it (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 0,
            y: 0,
            angle: 225,
          });

          expect(targetEdgeTitle).toBe("left top");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top-left corner when facing out of it (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 0,
            y: 0,
            angle: 225,
          });

          expect(targetEdgeTitle).toBe("left top");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top-right corner when facing out of it (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 1920,
            y: 0,
            angle: 315,
          });

          expect(targetEdgeTitle).toBe("right top");
          expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top-right corner when facing out of it (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 1080,
            y: 0,
            angle: 315,
          });

          expect(targetEdgeTitle).toBe("right top");
          expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the top-right corner when facing out of it (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 500,
            y: 0,
            angle: 315,
          });

          expect(targetEdgeTitle).toBe("right top");
          expect(targetPos.targetLeft).toBeCloseTo(500, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should stay on the bottom-left corner when facing out of it (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 0,
            y: 1080,
            angle: 135,
          });

          expect(targetEdgeTitle).toBe("left bottom");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(1080, 3);
        });

        it("should stay on the bottom-left corner when facing out of it (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 0,
            y: 2400,
            angle: 135,
          });

          expect(targetEdgeTitle).toBe("left bottom");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(2400, 3);
        });

        it("should stay on the bottom-left corner when facing out of it (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 0,
            y: 500,
            angle: 135,
          });

          expect(targetEdgeTitle).toBe("left bottom");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(500, 3);
        });

        it("should stay on the bottom-right corner when facing out of it (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 1920,
            y: 1080,
            angle: 45,
          });

          expect(targetEdgeTitle).toBe("right bottom");
          expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
          expect(targetPos.targetTop).toBeCloseTo(1080, 3);
        });

        it("should stay on the bottom-right corner when facing out of it (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 1080,
            y: 2400,
            angle: 45,
          });

          expect(targetEdgeTitle).toBe("right bottom");
          expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
          expect(targetPos.targetTop).toBeCloseTo(2400, 3);
        });

        it("should stay on the bottom-right corner when facing out of it (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 500,
            y: 500,
            angle: 45,
          });

          expect(targetEdgeTitle).toBe("right bottom");
          expect(targetPos.targetLeft).toBeCloseTo(500, 3);
          expect(targetPos.targetTop).toBeCloseTo(500, 3);
        });
      });
    });

    describe("sitting closer to the opposite wall than the facing wall", () => {
      describe("edges", () => {
        it("should reach the top edge from near the bottom edge (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 300,
            y: 980,
            angle: 270,
          });

          expect(targetEdgeTitle).toBe("top");
          expect(targetPos.targetLeft).toBeCloseTo(300, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top edge from near the bottom edge (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 300,
            y: 2300,
            angle: 270,
          });

          expect(targetEdgeTitle).toBe("top");
          expect(targetPos.targetLeft).toBeCloseTo(300, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top edge from near the bottom edge (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 300,
            y: 400,
            angle: 270,
          });

          expect(targetEdgeTitle).toBe("top");
          expect(targetPos.targetLeft).toBeCloseTo(300, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the right edge from near the left edge (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 100,
            y: 300,
            angle: 0,
          });

          expect(targetEdgeTitle).toBe("right");
          expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
          expect(targetPos.targetTop).toBeCloseTo(300, 3);
        });

        it("should reach the right edge from near the left edge (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 100,
            y: 300,
            angle: 0,
          });

          expect(targetEdgeTitle).toBe("right");
          expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
          expect(targetPos.targetTop).toBeCloseTo(300, 3);
        });

        it("should reach the right edge from near the left edge (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 100,
            y: 300,
            angle: 0,
          });

          expect(targetEdgeTitle).toBe("right");
          expect(targetPos.targetLeft).toBeCloseTo(500, 3);
          expect(targetPos.targetTop).toBeCloseTo(300, 3);
        });

        it("should reach the bottom edge from near the top edge (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 300,
            y: 100,
            angle: 90,
          });

          expect(targetEdgeTitle).toBe("bottom");
          expect(targetPos.targetLeft).toBeCloseTo(300, 3);
          expect(targetPos.targetTop).toBeCloseTo(1080, 3);
        });

        it("should reach the bottom edge from near the top edge (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 300,
            y: 100,
            angle: 90,
          });

          expect(targetEdgeTitle).toBe("bottom");
          expect(targetPos.targetLeft).toBeCloseTo(300, 3);
          expect(targetPos.targetTop).toBeCloseTo(2400, 3);
        });

        it("should reach the bottom edge from near the top edge (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 300,
            y: 100,
            angle: 90,
          });

          expect(targetEdgeTitle).toBe("bottom");
          expect(targetPos.targetLeft).toBeCloseTo(300, 3);
          expect(targetPos.targetTop).toBeCloseTo(500, 3);
        });

        it("should reach the left edge from near the right edge (HD 1920x1080)", () => {
          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 1820,
            y: 300,
            angle: 180,
          });

          expect(targetEdgeTitle).toBe("left");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(300, 3);
        });

        it("should reach the left edge from near the right edge (portrait 1080x2400)", () => {
          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 980,
            y: 300,
            angle: 180,
          });

          expect(targetEdgeTitle).toBe("left");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(300, 3);
        });

        it("should reach the left edge from near the right edge (box 500x500)", () => {
          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 400,
            y: 300,
            angle: 180,
          });

          expect(targetEdgeTitle).toBe("left");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(300, 3);
        });
      });

      describe("corners", () => {
        it("should reach the top-left corner from near the bottom-right corner (HD 1920x1080)", () => {
          const radians = Math.atan2(-980, -1820);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 1820,
            y: 980,
            angle,
          });

          expect(targetEdgeTitle).toBe("left top");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top-left corner from near the bottom-right corner (portrait 1080x2400)", () => {
          const radians = Math.atan2(-2300, -980);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 980,
            y: 2300,
            angle,
          });

          expect(targetEdgeTitle).toBe("left top");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top-left corner from near the bottom-right corner (box 500x500)", () => {
          const radians = Math.atan2(-400, -400);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 400,
            y: 400,
            angle,
          });

          expect(targetEdgeTitle).toBe("left top");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top-right corner from near the bottom-left corner (HD 1920x1080)", () => {
          const radians = Math.atan2(-980, 1820);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 100,
            y: 980,
            angle,
          });

          expect(targetEdgeTitle).toBe("right top");
          expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top-right corner from near the bottom-left corner (portrait 1080x2400)", () => {
          const radians = Math.atan2(-2300, 980);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 100,
            y: 2300,
            angle,
          });

          expect(targetEdgeTitle).toBe("right top");
          expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the top-right corner from near the bottom-left corner (box 500x500)", () => {
          const radians = Math.atan2(-400, 400);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 100,
            y: 400,
            angle,
          });

          expect(targetEdgeTitle).toBe("right top");
          expect(targetPos.targetLeft).toBeCloseTo(500, 3);
          expect(targetPos.targetTop).toBeCloseTo(0, 3);
        });

        it("should reach the bottom-left corner from near the top-right corner (HD 1920x1080)", () => {
          const radians = Math.atan2(980, -1820);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 1820,
            y: 100,
            angle,
          });

          expect(targetEdgeTitle).toBe("left bottom");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(1080, 3);
        });

        it("should reach the bottom-left corner from near the top-right corner (portrait 1080x2400)", () => {
          const radians = Math.atan2(2300, -980);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 980,
            y: 100,
            angle,
          });

          expect(targetEdgeTitle).toBe("left bottom");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(2400, 3);
        });

        it("should reach the bottom-left corner from near the top-right corner (box 500x500)", () => {
          const radians = Math.atan2(400, -400);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 400,
            y: 100,
            angle,
          });

          expect(targetEdgeTitle).toBe("left bottom");
          expect(targetPos.targetLeft).toBeCloseTo(0, 3);
          expect(targetPos.targetTop).toBeCloseTo(500, 3);
        });

        it("should reach the bottom-right corner from near the top-left corner (HD 1920x1080)", () => {
          const radians = Math.atan2(980, 1820);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastHD.cast({
            x: 100,
            y: 100,
            angle,
          });

          expect(targetEdgeTitle).toBe("right bottom");
          expect(targetPos.targetLeft).toBeCloseTo(1920, 3);
          expect(targetPos.targetTop).toBeCloseTo(1080, 3);
        });

        it("should reach the bottom-right corner from near the top-left corner (portrait 1080x2400)", () => {
          const radians = Math.atan2(2300, 980);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastPortrait.cast({
            x: 100,
            y: 100,
            angle,
          });

          expect(targetEdgeTitle).toBe("right bottom");
          expect(targetPos.targetLeft).toBeCloseTo(1080, 3);
          expect(targetPos.targetTop).toBeCloseTo(2400, 3);
        });

        it("should reach the bottom-right corner from near the top-left corner (box 500x500)", () => {
          const radians = Math.atan2(400, 400);
          const angle = ((radians * 180) / Math.PI + 360) % 360;

          const { targetEdgeTitle, targetPos } = rayCastBox.cast({
            x: 100,
            y: 100,
            angle,
          });

          expect(targetEdgeTitle).toBe("right bottom");
          expect(targetPos.targetLeft).toBeCloseTo(500, 3);
          expect(targetPos.targetTop).toBeCloseTo(500, 3);
        });
      });
    });
  });

  describe("Invalid inputs", () => {
    describe("x", () => {
      it("should throw a TypeError when x is missing", () => {
        expect(() => {
          rayCastBox.cast({
            x: undefined,
            y: 250,
            angle: 0,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.cast({
            x: "250",
            y: 250,
            angle: 0,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for null", () => {
        expect(() => {
          rayCastBox.cast({
            x: null,
            y: 250,
            angle: 0,
          });
        }).toThrow(TypeError);
      });
    });

    describe("y", () => {
      it("should throw a TypeError when y is missing", () => {
        expect(() => {
          rayCastBox.cast({
            x: 250,
            y: undefined,
            angle: 0,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.cast({
            x: 250,
            y: "250",
            angle: 0,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for null", () => {
        expect(() => {
          rayCastBox.cast({
            x: 250,
            y: null,
            angle: 0,
          });
        }).toThrow(TypeError);
      });
    });

    describe("angle", () => {
      it("should throw a TypeError when angle is missing", () => {
        expect(() => {
          rayCastBox.cast({
            x: 250,
            y: 250,
            angle: undefined,
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for a string", () => {
        expect(() => {
          rayCastBox.cast({
            x: 250,
            y: 250,
            angle: "90",
          });
        }).toThrow(TypeError);
      });

      it("should throw a TypeError for null", () => {
        expect(() => {
          rayCastBox.cast({
            x: 250,
            y: 250,
            angle: null,
          });
        }).toThrow(TypeError);
      });
    });
  });
});
