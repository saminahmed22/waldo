import styles from "./Water.module.css";

// Components
import Layer from "../Layer/Layer";
// Helpers
import { getRandomNum } from "../../helpers/getRandomNum";

export default function Water({ mode }) {
  const getAssetURL = ({ name }) => {
    const assetURLs = import.meta.glob("../../assets/**", {
      eager: true,
      import: "default",
    });

    const filteredURLs = Object.keys(assetURLs).filter((address) =>
      address.includes(name),
    );

    const assetKeyAddress = filteredURLs[0];
    const targetURL = assetURLs[assetKeyAddress];

    console.log(targetURL);

    return targetURL;
  };

  return (
    <div className={styles.water}>
      <Layer
        level={1}
        elements={{
          decors: {
            count: 8,
            adjustCountBasedOnViewPortSize: true,
            randomOrder: false,
            offsetX: 75,
            offsetY: 75,
            elementStyle: {
              height: "75px",
              width: "75px",
              cursor: "pointer",
              position: "absolute",
              imageRendering: "pixelated",
            },

            elementRandomStyle: () => {
              return {
                rotate: `${getRandomNum({ min: 0, max: 360 })}deg`,
              };
            },
          },
        }}
        layerStyles={{
          pointerEvents: "none",
        }}
      />

      <Layer
        level={2}
        layerStyles={{
          backgroundImage: `url("${getAssetURL({ name: "waves" })}")`,
          backgroundColor: "#26acdc26",
          backgroundSize: "auto 100px",
          backgroundRepeat: "repeat",
          opacity: 0.7,
          imageRendering: "pixelated",
          position: "absolute",
          zIndex: 4,
          pointerEvents: "none",
        }}
      />

      <Layer
        level={3}
        layerStyles={{
          backgroundColor: "#26acdccc",
        }}
        elements={{
          fishies: {
            count: 50,
            adjustCountBasedOnViewPortSize: true,
            randomOrder: false,
            offsetX: 75,
            offsetY: 75,
            elementStyle: {
              height: "75px",
              width: "75px",
              cursor: "pointer",
              position: "absolute",
              imageRendering: "pixelated",
            },

            elementRandomStyle: () => {
              return {
                rotate: `${getRandomNum({ min: 0, max: 360 })}deg`,
              };
            },
          },
        }}
      />

      <Layer
        level={4}
        layerStyles={{
          backgroundColor: "#d3b9a2",
        }}
        elements={{
          // rocks: {
          //   count: 15,
          //   adjustCountBasedOnViewPortSize: true,
          //   randomOrder: false,
          //   offsetX: 75,
          //   offsetY: 75,
          //   elementStyle: {
          //     height: "75px",
          //     width: "75px",
          //     cursor: "pointer",
          //     position: "absolute",
          //     imageRendering: "pixelated",
          //     outline: "1px solid red",
          //   },
          // },
          // trees: {
          //   count: 120,
          //   adjustCountBasedOnViewPortSize: true,
          //   randomOrder: false,
          //   offsetX: 75,
          //   offsetY: 75,
          //   elementStyle: {
          //     height: "75px",
          //     width: "75px",
          //     cursor: "pointer",
          //     position: "absolute",
          //     imageRendering: "pixelated",
          //     outline: "1px solid blue",
          //   },
          //   elementRandomStyle: () => {
          //     return {
          //       transform: `scaleX(${getRandomNum({ max: 1 }) === 1 ? 1 : -1})`,
          //     };
          //   },
          // },
          circles: {
            count: 120,
            adjustCountBasedOnViewPortSize: true,
            randomOrder: false,
            offsetX: 75,
            offsetY: 75,
            elementStyle: {
              height: "75px",
              width: "75px",
              cursor: "pointer",
              position: "absolute",
              imageRendering: "pixelated",
              outline: "1px solid blue",
              borderRadius: "50%",
            },

            elementRandomStyle: () => {
              return {
                transform: `scaleX(${getRandomNum({ max: 1 }) === 1 ? 1 : -1})`,
              };
            },
          },
        }}
      />
    </div>
  );
}

/*

Since the element gets pushed from one corner, let say the pos of it is [100, 100], so it's coordinates for each conder is,

element 1:
top-left = [100, 100]
top-right = [100, 175]
bottom-left = [175, 100]
bottom-right = [175, 175]

combined: [100, 175, 100, 175]



element 2:
top-left = [150, 120]
top-right = [150, 195]
bottom-left = [225, 120]
bottom-right = [225, 195]

combined: [150, 120, 195, 225]

element 3:
top-left = [300, 400]
top-right = [300, 475]
bottom-left = [375, 400]
bottom-right = [375, 475]


how to determine which elements are overlapping?


try 2:
as I'm already storing the positions of the element, whenever I'm going to add a new element, I can generate a random position

*/
