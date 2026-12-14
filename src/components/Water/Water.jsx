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
        duplicateLayer={true}
        layerStyles={{
          pointerEvents: "none",
          zIndex: 500,
        }}
        duplicatedLayerStyles={{
          zIndex: 380, // below water(level 2) shadow level
          position: "absolute",
          top: "60px",
          left: "-14px",
          pointerEvents: "none",
          filter: "brightness(0) blur(3px)",
          opacity: 0.5,
        }}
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
              // filter: "drop-shadow(rgba(0, 0, 0, 0.5) -7px 8px 3px)",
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
        level={2}
        duplicateLayer={true}
        layerStyles={{
          backgroundImage: `url(${getAssetURL({ name: "waves" })})`,
          backgroundColor: "rgba(38, 172, 220, 0.65)",
          backgroundSize: "auto 100px",
          backgroundRepeat: "repeat",
          opacity: 0.7,
          imageRendering: "pixelated",
          position: "absolute",
          pointerEvents: "none",

          zIndex: 400,
        }}
        duplicatedLayerStyles={{
          backgroundImage: `url(${getAssetURL({ name: "waves" })})`,

          backgroundSize: "auto 130px",
          backgroundRepeat: "repeat",
          opacity: 0.5,
          imageRendering: "pixelated",
          position: "absolute",
          top: "5px",
          pointerEvents: "none",
          filter: "brightness(0) blur(3px)",
          zIndex: 390,
        }}
      />

      <Layer
        level={3}
        layerStyles={{ zIndex: 300 }}
        duplicatedLayerStyles={{
          zIndex: 270, // below water(level 2) shadow level
          position: "absolute",
          top: "25px",
          left: "-6px",
          pointerEvents: "none",
          filter: "brightness(0) blur(3px)",
          opacity: 0.5,
        }}
        duplicateLayer={true}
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
              const randomStylesForOriginal = {
                rotate: `${getRandomNum({ min: 0, max: 360 })}deg`,
              };

              const randomStylesForDuplicate = {};

              return { randomStylesForOriginal, randomStylesForDuplicate };
            },

            elementMouseEnterStyle: {
              filter: `drop-shadow(2px 0 0 rgb(0, 255, 30))
    drop-shadow(-2px 0 0 rgb(0, 255, 30)) drop-shadow(0 2px 0 rgb(0, 255, 30))
    drop-shadow(0 -2px 0 rgb(0, 255, 30))`,
            },

            elementMouseLeaveStyle: {
              filter: `none`,
            },

            elementClickStyle: {
              filter: `drop-shadow(2px 0 0 rgb(255, 54, 50))
    drop-shadow(-2px 0 0 rgb(255, 54, 50)) drop-shadow(0 2px 0 rgb(255, 54, 50))
    drop-shadow(0 -2px 0 rgb(255, 54, 50))`,
            },
          },
        }}
      />

      <Layer
        level={4}
        layerStyles={{
          backgroundImage: `url(${getAssetURL({ name: "sands" })})`,
          backgroundColor: "#d3b9a2",
          backgroundSize: "auto 50px",
          backgroundRepeat: "repeat",
          opacity: 1,
          imageRendering: "pixelated",
          zIndex: 200,
        }}
        elements={{
          rocks: {
            count: 7,
            adjustCountBasedOnViewPortSize: true,
            randomOrder: false,
            offsetX: 75,
            offsetY: 75,
            elementStyle: {
              height: "75px",
              width: "75px",
              position: "absolute",
              imageRendering: "pixelated",
              pointerEvents: "none",
              filter: "drop-shadow(rgba(0, 0, 0, .5) -2px 10px 3px)",
            },
          },
          trees: {
            count: 50,
            adjustCountBasedOnViewPortSize: true,
            randomOrder: true,
            offsetX: 75,
            offsetY: 75,
            duplicateElement: true,
            elementStyle: {
              height: "75px",
              width: "75px",
              cursor: "pointer",
              position: "absolute",
              imageRendering: "pixelated",
              pointerEvents: "none",
            },
            duplicateElementStyle: {
              height: "75px",
              width: "75px",
              cursor: "pointer",
              position: "absolute",
              imageRendering: "pixelated",
              pointerEvents: "none",
              transform: "scaleY(-1)",
              rotate: "16deg",
              filter: "brightness(0)",
              opacity: 0.3,
            },
            elementRandomStyle: () => {
              const scaleXValue = getRandomNum({ max: 1 }) === 1 ? 1 : -1;

              const randomStylesForOriginal = {
                transform: `scaleX(${scaleXValue})`,
              };

              // -1 as it get replaced by the new scaleX
              const randomStylesForDuplicate = {
                transform: `scale(${scaleXValue === 1 ? 1 : -1}, -1)`,
              };

              return { randomStylesForOriginal, randomStylesForDuplicate };
            },
          },
          // circles: {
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
          //     borderRadius: "50%",
          //   },

          //   elementRandomStyle: () => {
          //     return {
          //       transform: `scaleX(${getRandomNum({ max: 1 }) === 1 ? 1 : -1})`,
          //     };
          //   },
          // },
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
