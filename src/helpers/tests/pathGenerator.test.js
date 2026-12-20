import { PathGenerator } from "../pathGenerator";

// describe("Favourable range generate", () => {
//   const generator0 = new PathGenerator({
//     height: 500,
//     width: 500,
//     padding: 0,
//     favourableAngleRange: 0,
//   });

//   const generator60 = new PathGenerator({
//     height: 500,
//     width: 500,
//     padding: 0,
//     favourableAngleRange: 60,
//   });

//   const generator180 = new PathGenerator({
//     height: 500,
//     width: 500,
//     padding: 0,
//     favourableAngleRange: 180,
//   });

//   describe("Left edge", () => {
//     describe("favourableAngleRange 0", () => {
//       it("returns zero-width ranges at 270 and 90", () => {
//         const result = generator0.getFavourableAngleRange({ a: 270, b: 90 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 270, rangeEnd: 270 },
//           rangeB: { rangeStart: 90, rangeEnd: 90 },
//         });
//       });
//     });

//     describe("favourableAngleRange 60", () => {
//       it("returns 270-330 and 30-90", () => {
//         const result = generator60.getFavourableAngleRange({ a: 270, b: 90 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 270, rangeEnd: 330 },
//           rangeB: { rangeStart: 30, rangeEnd: 90 },
//         });
//       });
//     });

//     describe("favourableAngleRange 180", () => {
//       it("wraps both ranges to 270-90", () => {
//         const result = generator180.getFavourableAngleRange({ a: 270, b: 90 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 270, rangeEnd: 90 },
//           rangeB: { rangeStart: 270, rangeEnd: 90 },
//         });
//       });
//     });
//   });

//   describe("Right edge", () => {
//     describe("favourableAngleRange 0", () => {
//       it("returns zero-width ranges at 90 and 270", () => {
//         const result = generator0.getFavourableAngleRange({ a: 90, b: 270 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 90, rangeEnd: 90 },
//           rangeB: { rangeStart: 270, rangeEnd: 270 },
//         });
//       });
//     });

//     describe("favourableAngleRange 60", () => {
//       it("returns 90-150 and 210-270", () => {
//         const result = generator60.getFavourableAngleRange({ a: 90, b: 270 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 90, rangeEnd: 150 },
//           rangeB: { rangeStart: 210, rangeEnd: 270 },
//         });
//       });
//     });

//     describe("favourableAngleRange 180", () => {
//       it("returns 90-270 for both ranges", () => {
//         const result = generator180.getFavourableAngleRange({ a: 90, b: 270 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 90, rangeEnd: 270 },
//           rangeB: { rangeStart: 90, rangeEnd: 270 },
//         });
//       });
//     });
//   });

//   describe("Top edge", () => {
//     describe("favourableAngleRange 0", () => {
//       it("returns zero-width ranges at 0 and 180", () => {
//         const result = generator0.getFavourableAngleRange({ a: 0, b: 180 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 0, rangeEnd: 0 },
//           rangeB: { rangeStart: 180, rangeEnd: 180 },
//         });
//       });
//     });

//     describe("favourableAngleRange 60", () => {
//       it("returns 0-60 and 120-180", () => {
//         const result = generator60.getFavourableAngleRange({ a: 0, b: 180 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 0, rangeEnd: 60 },
//           rangeB: { rangeStart: 120, rangeEnd: 180 },
//         });
//       });
//     });

//     describe("favourableAngleRange 180", () => {
//       it("returns 0-180 for both ranges", () => {
//         const result = generator180.getFavourableAngleRange({ a: 0, b: 180 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 0, rangeEnd: 180 },
//           rangeB: { rangeStart: 0, rangeEnd: 180 },
//         });
//       });
//     });
//   });

//   describe("Bottom edge", () => {
//     describe("favourableAngleRange 0", () => {
//       it("returns zero-width ranges at 180 and 360", () => {
//         const result = generator0.getFavourableAngleRange({ a: 180, b: 0 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 180, rangeEnd: 180 },
//           rangeB: { rangeStart: 360, rangeEnd: 360 },
//         });
//       });
//     });

//     describe("favourableAngleRange 60", () => {
//       it("returns 180-240 and 300-360", () => {
//         const result = generator60.getFavourableAngleRange({ a: 180, b: 0 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 180, rangeEnd: 240 },
//           rangeB: { rangeStart: 300, rangeEnd: 360 },
//         });
//       });
//     });

//     describe("favourableAngleRange 180", () => {
//       it("returns 180-360 for both ranges", () => {
//         const result = generator180.getFavourableAngleRange({ a: 180, b: 0 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 180, rangeEnd: 360 },
//           rangeB: { rangeStart: 180, rangeEnd: 360 },
//         });
//       });
//     });
//   });

//   describe("Left-top edge", () => {
//     describe("favourableAngleRange 0", () => {
//       it("returns zero-width ranges at 0 and 90", () => {
//         const result = generator0.getFavourableAngleRange({ a: 0, b: 90 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 0, rangeEnd: 0 },
//           rangeB: { rangeStart: 90, rangeEnd: 90 },
//         });
//       });
//     });

//     describe("favourableAngleRange 60", () => {
//       it("returns 0-60 and 30-90", () => {
//         const result = generator60.getFavourableAngleRange({ a: 0, b: 90 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 0, rangeEnd: 60 },
//           rangeB: { rangeStart: 30, rangeEnd: 90 },
//         });
//       });
//     });

//     describe("favourableAngleRange 180", () => {
//       it("returns 0-180 and wraps the second range to 270-90", () => {
//         const result = generator180.getFavourableAngleRange({ a: 0, b: 90 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 0, rangeEnd: 180 },
//           rangeB: { rangeStart: 270, rangeEnd: 90 },
//         });
//       });
//     });
//   });

//   describe("Right-top edge", () => {
//     describe("favourableAngleRange 0", () => {
//       it("returns zero-width ranges at 90 and 180", () => {
//         const result = generator0.getFavourableAngleRange({ a: 90, b: 180 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 90, rangeEnd: 90 },
//           rangeB: { rangeStart: 180, rangeEnd: 180 },
//         });
//       });
//     });

//     describe("favourableAngleRange 60", () => {
//       it("returns 90-150 and 120-180", () => {
//         const result = generator60.getFavourableAngleRange({ a: 90, b: 180 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 90, rangeEnd: 150 },
//           rangeB: { rangeStart: 120, rangeEnd: 180 },
//         });
//       });
//     });

//     describe("favourableAngleRange 180", () => {
//       it("returns 90-270 and 0-180", () => {
//         const result = generator180.getFavourableAngleRange({ a: 90, b: 180 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 90, rangeEnd: 270 },
//           rangeB: { rangeStart: 0, rangeEnd: 180 },
//         });
//       });
//     });
//   });

//   describe("Left-bottom", () => {
//     describe("favourableAngleRange 0", () => {
//       it("returns zero-width ranges at 270 and 360", () => {
//         const result = generator0.getFavourableAngleRange({ a: 270, b: 360 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 270, rangeEnd: 270 },
//           rangeB: { rangeStart: 360, rangeEnd: 360 },
//         });
//       });
//     });

//     describe("favourableAngleRange 60", () => {
//       it("returns 270-330 and 300-360", () => {
//         const result = generator60.getFavourableAngleRange({ a: 270, b: 360 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 270, rangeEnd: 330 },
//           rangeB: { rangeStart: 300, rangeEnd: 360 },
//         });
//       });
//     });

//     describe("favourableAngleRange 180", () => {
//       it("wraps the first range to 270-90 and returns 180-360", () => {
//         const result = generator180.getFavourableAngleRange({ a: 270, b: 360 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 270, rangeEnd: 90 },
//           rangeB: { rangeStart: 180, rangeEnd: 360 },
//         });
//       });
//     });
//   });

//   describe("Right-Bottom", () => {
//     describe("favourableAngleRange 0", () => {
//       it("returns zero-width ranges at 180 and 270", () => {
//         const result = generator0.getFavourableAngleRange({ a: 180, b: 270 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 180, rangeEnd: 180 },
//           rangeB: { rangeStart: 270, rangeEnd: 270 },
//         });
//       });
//     });

//     describe("favourableAngleRange 60", () => {
//       it("returns 180-240 and 210-270", () => {
//         const result = generator60.getFavourableAngleRange({ a: 180, b: 270 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 180, rangeEnd: 240 },
//           rangeB: { rangeStart: 210, rangeEnd: 270 },
//         });
//       });
//     });

//     describe("favourableAngleRange 180", () => {
//       it("returns 180-360 and 90-270", () => {
//         const result = generator180.getFavourableAngleRange({ a: 180, b: 270 });
//         expect(result).toEqual({
//           rangeA: { rangeStart: 180, rangeEnd: 360 },
//           rangeB: { rangeStart: 90, rangeEnd: 270 },
//         });
//       });
//     });
//   });

//   describe("Handle invalid input", () => {
//     it("should throw range error if range is less than 0", () => {
//       const generator = new PathGenerator({
//         height: 500,
//         width: 500,
//         padding: 0,
//         favourableAngleRange: -10,
//       });

//       expect(() => {
//         generator.getFavourableAngleRange({ a: 90, b: 270 });
//       }).toThrow(RangeError);
//     });

//     it("should throw range error if range is greater than 180", () => {
//       const generator = new PathGenerator({
//         height: 500,
//         width: 500,
//         padding: 0,
//         favourableAngleRange: 360,
//       });

//       expect(() => {
//         generator.getFavourableAngleRange({ a: 90, b: 270 });
//       }).toThrow(RangeError);
//     });

//     it("should throw if range not a number", () => {
//       const generator = new PathGenerator({
//         height: 500,
//         width: 500,
//         padding: 0,
//         favourableAngleRange: "60",
//       });

//       expect(() => {
//         generator.getFavourableAngleRange({ a: 90, b: 270 });
//       }).toThrow(TypeError);
//     });

//     it("should throw if range a is not a number", () => {
//       const generator = new PathGenerator({
//         height: 500,
//         width: 500,
//         padding: 0,
//         favourableAngleRange: "60",
//       });

//       expect(() => {
//         generator.getFavourableAngleRange({ a: "90", b: 270 });
//       }).toThrow(TypeError);
//     });

//     it("should throw if range b not a number", () => {
//       const generator = new PathGenerator({
//         height: 500,
//         width: 500,
//         padding: 0,
//         favourableAngleRange: 60,
//       });

//       expect(() => {
//         generator.getFavourableAngleRange({ a: 90, b: null });
//       }).toThrow(TypeError);
//     });
//   });
// });

describe("PathGenerator.getFavourableRange", () => {
  describe("Handles maximum possbile range for edges", () => {
    describe("Any at 0 degrees", () => {
      const generator = new PathGenerator({
        height: 500,
        width: 500,
        padding: 20,
        favourableAngleRange: 0,
      });

      it("should return 270 to 360 and 0 to 90 for left", () => {
        const range = generator.getFavourableRange({ edge: "left" });

        expect(range).toEqual([
          { start: 270, end: 360 },
          { start: 0, end: 90 },
        ]);
      });

      it("should return 90 to 270 for right", () => {
        const range = generator.getFavourableRange({ edge: "right" });

        expect(range).toEqual([{ start: 90, end: 270 }]);
      });

      it("should return 0 to 180 for top", () => {
        const range = generator.getFavourableRange({ edge: "top" });

        expect(range).toEqual([{ start: 0, end: 180 }]);
      });

      it("should return 180 to 360 for bottom", () => {
        const range = generator.getFavourableRange({ edge: "bottom" });

        expect(range).toEqual([{ start: 180, end: 360 }]);
      });

      it("should return 0 to 90 for left top", () => {
        const range = generator.getFavourableRange({ edge: "left top" });

        expect(range).toEqual([{ start: 0, end: 90 }]);
      });

      it("should return 90 to 180 for right top", () => {
        const range = generator.getFavourableRange({ edge: "right top" });

        expect(range).toEqual([{ start: 90, end: 180 }]);
      });

      it("should return 180 to 270 for right bottom", () => {
        const range = generator.getFavourableRange({ edge: "right bottom" });

        expect(range).toEqual([{ start: 180, end: 270 }]);
      });

      it("should return 270 to 360 for left bottom", () => {
        const range = generator.getFavourableRange({ edge: "left bottom" });

        expect(range).toEqual([{ start: 270, end: 360 }]);
      });
    });

    describe("Corners 90 degrees", () => {
      const generator = new PathGenerator({
        height: 500,
        width: 500,
        padding: 20,
        favourableAngleRange: 90,
      });

      it("should return 0 to 90 for left top", () => {
        const range = generator.getFavourableRange({ edge: "left top" });

        expect(range).toEqual([{ start: 0, end: 90 }]);
      });

      it("should return 90 to 180 for right top", () => {
        const range = generator.getFavourableRange({ edge: "right top" });

        expect(range).toEqual([{ start: 90, end: 180 }]);
      });

      it("should return 180 to 270 for right bottom", () => {
        const range = generator.getFavourableRange({ edge: "right bottom" });

        expect(range).toEqual([{ start: 180, end: 270 }]);
      });

      it("should return 270 to 360 for left bottom", () => {
        const range = generator.getFavourableRange({ edge: "left bottom" });

        expect(range).toEqual([{ start: 270, end: 360 }]);
      });
    });

    describe("Edges at 180 degrees", () => {
      const generator = new PathGenerator({
        height: 500,
        width: 500,
        padding: 20,
        favourableAngleRange: 180,
      });

      it("should return 270 to 360 and 0 to 90 for left", () => {
        const range = generator.getFavourableRange({ edge: "left" });

        expect(range).toEqual([
          { start: 270, end: 360 },
          { start: 0, end: 90 },
        ]);
      });

      it("should return 90 to 270 for right", () => {
        const range = generator.getFavourableRange({ edge: "right" });

        expect(range).toEqual([{ start: 90, end: 270 }]);
      });

      it("should return 0 to 180 for top", () => {
        const range = generator.getFavourableRange({ edge: "top" });

        expect(range).toEqual([{ start: 0, end: 180 }]);
      });

      it("should return 180 to 360 for bottom", () => {
        const range = generator.getFavourableRange({ edge: "bottom" });

        expect(range).toEqual([{ start: 180, end: 360 }]);
      });
    });
  });

  describe("Handles invalid types", () => {
    const generator = new PathGenerator({
      height: 500,
      width: 500,
      padding: 20,
      favourableAngleRange: 30,
    });

    it("should throw a TypeError when edge is missing", () => {
      expect(() => {
        generator.getFavourableRange({});
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for a number", () => {
      expect(() => {
        generator.getFavourableRange({ edge: 1 });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for 0", () => {
      expect(() => {
        generator.getFavourableRange({ edge: 0 });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for NaN", () => {
      expect(() => {
        generator.getFavourableRange({ edge: NaN });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for null", () => {
      expect(() => {
        generator.getFavourableRange({ edge: null });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for undefined", () => {
      expect(() => {
        generator.getFavourableRange({ edge: undefined });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for true", () => {
      expect(() => {
        generator.getFavourableRange({ edge: true });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for false", () => {
      expect(() => {
        generator.getFavourableRange({ edge: false });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for an array", () => {
      expect(() => {
        generator.getFavourableRange({ edge: ["top"] });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for an object", () => {
      expect(() => {
        generator.getFavourableRange({ edge: { name: "top" } });
      }).toThrow(TypeError);
    });

    it("should throw a TypeError for a function", () => {
      expect(() => {
        generator.getFavourableRange({ edge: () => "top" });
      }).toThrow(TypeError);
    });

    it("should not throw for top", () => {
      expect(() => {
        generator.getFavourableRange({ edge: "top" });
      }).not.toThrow();
    });

    it("should not throw for right", () => {
      expect(() => {
        generator.getFavourableRange({ edge: "right" });
      }).not.toThrow();
    });

    it("should not throw for bottom", () => {
      expect(() => {
        generator.getFavourableRange({ edge: "bottom" });
      }).not.toThrow();
    });

    it("should not throw for left", () => {
      expect(() => {
        generator.getFavourableRange({ edge: "left" });
      }).not.toThrow();
    });

    it("should not throw for left top", () => {
      expect(() => {
        generator.getFavourableRange({ edge: "left top" });
      }).not.toThrow();
    });

    it("should not throw for right top", () => {
      expect(() => {
        generator.getFavourableRange({ edge: "right top" });
      }).not.toThrow();
    });

    it("should not throw for left bottom", () => {
      expect(() => {
        generator.getFavourableRange({ edge: "left bottom" });
      }).not.toThrow();
    });

    it("should not throw for right bottom", () => {
      expect(() => {
        generator.getFavourableRange({ edge: "right bottom" });
      }).not.toThrow();
    });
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

  it("should add to both axis when going top-left corner", () => {
    const { paddedX, paddedY } = generator.adjustForPadding({
      wall: "left top",
      x: 0,
      y: 0,
    });

    expect(paddedX).equals(20);
    expect(paddedY).equals(20);
  });

  it("should sub from X and add to Y when going top-right corner", () => {
    const { paddedX, paddedY } = generator.adjustForPadding({
      wall: "right top",
      x: 500,
      y: 0,
    });

    expect(paddedX).equals(480);
    expect(paddedY).equals(20);
  });

  it("should add too X and sub from Y when going bottom-left corner", () => {
    const { paddedX, paddedY } = generator.adjustForPadding({
      wall: "left bottom",
      x: 0,
      y: 500,
    });

    expect(paddedX).equals(20);
    expect(paddedY).equals(480);
  });

  it("should sub from both X and Y when going bottom-right corner", () => {
    const { paddedX, paddedY } = generator.adjustForPadding({
      wall: "right bottom",
      x: 500,
      y: 500,
    });

    expect(paddedX).equals(480);
    expect(paddedY).equals(480);
  });
});
