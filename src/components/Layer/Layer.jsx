import styles from "./Layer.module.css";

// Hooks
import { useState, useRef, useEffect, cloneElement, Fragment } from "react";

// Helpers
import { getRandomNum } from "../../helpers/getRandomNum";
import getViewPortSize from "../../helpers/getViewPortSize";
import getPoissionSamplings from "../../helpers/possion";

/*
Element options: count, randomOrder, offsetX, offsetY, elementStyle
*/
export default function Layer({
  level = 1,
  duplicateLayer = false,
  layerAnimatable = false,
  layerAnimatableStyles = [],
  elements = {},
  layerStyles = {},
  duplicatedLayerStyles = {},
}) {
  // states
  const [viewPortSize, setViewPortSize] = useState(getViewPortSize());

  // Refs
  const elementFamily = useRef({});

  // Effects

  // Layer specific animations
  useEffect(() => {
    if (!layerAnimatable) return;

    const attachLayerAnimation = ({ layer }) => {
      layer.animate(...layerAnimatableStyles);
    };

    const targetLayers = document.querySelectorAll(`.layer_${level}`);

    targetLayers.forEach((layer) => {
      attachLayerAnimation({ layer });
    });
  }, []);

  // Element specific animations
  useEffect(() => {
    const attachSwimAnimation = ({ targetElement }) => {
      targetElement.animate(
        [
          {
            offsetDistance: `0%`,
            easing: "linear",
          },

          { easing: "linear" },

          {
            offsetDistance: `100%`,
            easing: "linear",
          },
        ],
        {
          // sync options
          duration: 50000,
          iterations: Infinity,
          fill: "forwards",
        },
      );
    };

    Object.entries(elements).forEach(([key, value]) => {
      if (value.animatable) {
        const elementClasses = elementFamily.current[key];

        elementClasses.forEach((elementClass) => {
          const targetElements = document.querySelectorAll(`.${elementClass}`);

          console.log(targetElements);
          targetElements.forEach((targetElement) => {
            attachSwimAnimation({ targetElement });
          });
        });
      }
    });
  }, [elements]);

  const uniquePositions = getPoissionSamplings({
    height: viewPortSize.top - 75,
    width: viewPortSize.left - 75,
    radius: 60,
  });

  const getPositions = () => {
    const randomIndex = getRandomNum({
      min: 0,
      max: uniquePositions.length - 1,
    });

    let samplePos = undefined;

    while (!samplePos) {
      samplePos = uniquePositions[randomIndex];
    }

    let [posX, posY] = uniquePositions.splice(randomIndex, 1)[0];

    return { posX, posY };
  };

  // Event based Styles
  const applyEventStyles = ({ event, styles }) => {
    const element = event.target.closest("img");

    if (!element) return;

    Object.assign(element.style, styles);
  };

  const getElement = ({
    key,
    index,
    assetURL,
    animatable,
    offsetX = 0,
    offsetY = 0,
    duplicateElement,
    elementStyle,
    duplicateElementStyle,
    elementRandomStyle = () => {
      const randomStylesForOriginal = {};
      const randomStylesForDuplicate = {};

      return { randomStylesForOriginal, randomStylesForDuplicate };
    },
    elementMouseEnterStyle,
    elementMouseLeaveStyle,
    elementMouseDownStyle,
    elementMouseUpStyle,
    elementClickStyle,
  }) => {
    if (!uniquePositions.length) return;

    const elementID = `${key}_${index}`;

    const { posX, posY } = getPositions({ offsetX, offsetY });

    const { randomStylesForOriginal, randomStylesForDuplicate } =
      elementRandomStyle();

    elementFamily.current = {
      ...elementFamily.current,
      [key]: new Set([...(elementFamily.current[key] || []), elementID]),
    };

    const element = (
      <img
        key={elementID}
        src={assetURL}
        alt={`A ${key.slice(0, -1)}`} // Asset names are saved in plural forms, e.g., "rocks" -> "rock"
        className={`${styles.decor} ${elementID}`}
        style={{
          left: `${posX}px`,
          top: `${posY}px`,

          ...(animatable && {
            offsetPath:
              "path('M 334.017 208.315 C 400.496 263.834 492.89 308.588 513.636 402.652 C 528.609 470.538 481.684 523.395 426.126 555.251 C 400.646 569.862 282.717 535.623 250.643 521.739 C 239.556 516.939 212.627 504.752 215.646 488.39 C 227.59 423.669 547.908 422.223 574.197 421.011 C 605.765 419.556 777.092 420.553 756.309 349.372 C 729.245 256.676 534.126 164.346 455.395 132.007 C 404.477 111.092 145.945 19.643 98.632 58.691 C 58.25 92.018 38.25 269.152 42.868 319.429 C 47.482 369.663 68.268 404.653 120.228 373.335 C 223.898 310.849 250.648 137.808 330.489 47.858 C 392.526 -22.034 455.346 88.965 489.05 130.586 C 552.374 208.786 711.889 402.529 705.051 512.477 C 700.084 592.329 564.494 578.126 511.861 572.474 C 429.607 563.643 288.231 528.264 250.175 444.47 C 236.874 415.181 244.703 395.402 245.53 364.997 C 247.447 294.488 220.665 227.793 216.084 158.692 C 210.12 68.738 320.822 197.296 334.017 208.315 Z')",

            left: `50%`,
            top: `10%`,
          }),

          offsetRotate: "auto",

          ...elementStyle,

          ...randomStylesForOriginal,
        }}
        draggable={false}
        onMouseEnter={(e) => {
          applyEventStyles({ event: e, styles: elementMouseEnterStyle });
        }}
        onMouseLeave={(e) => {
          applyEventStyles({ event: e, styles: elementMouseLeaveStyle });
        }}
        onMouseDown={(e) => {
          applyEventStyles({ event: e, styles: elementMouseDownStyle });
        }}
        onMouseUp={(e) => {
          applyEventStyles({ event: e, styles: elementMouseUpStyle });
        }}
        onClick={(e) => {
          applyEventStyles({ event: e, styles: elementClickStyle });
        }}
      />
    );

    return duplicateElement ? (
      <Fragment key={`Fragment_${elementID}`}>
        {element}
        {cloneElement(element, {
          style: {
            top: `${posY + 65}px`,
            left: `${posX - 10}px`,

            ...duplicateElementStyle,

            ...randomStylesForDuplicate,
          },
          key: `${elementID}_duplicate`,
        })}
      </Fragment>
    ) : (
      element
    );
  };

  const getElementsGroup = ({ key, value, assetURLs }) => {
    const groupArr = [];

    let {
      count,
      adjustCountBasedOnViewPortSize,
      randomOrder,
      offsetX,
      offsetY,
      animatable,
      duplicateElement,
      elementStyle,
      duplicateElementStyle,
      elementRandomStyle,
      elementMouseEnterStyle,
      elementMouseLeaveStyle,
      elementMouseDownStyle,
      elementMouseUpStyle,
      elementClickStyle,
    } = value;

    const filteredURLs = Object.keys(assetURLs).filter((address) =>
      address.includes(key),
    );

    const maxAssetCount = filteredURLs.length;

    // Adjust count based on viewport size
    if (
      adjustCountBasedOnViewPortSize &&
      (viewPortSize.left < 800 || viewPortSize.top < 500)
    ) {
      count = Math.floor(count / 2);
    }

    for (let index = 0; index < count; index++) {
      let targetAsset;

      if (!uniquePositions.length) break;

      if (randomOrder) {
        targetAsset = getRandomNum({ min: 0, max: maxAssetCount - 1 });
      } else {
        targetAsset = index < maxAssetCount - 1 ? index : index % maxAssetCount;
      }

      /*
      Need to filter since I'm importing all the assets at once

      And again query the assetURLs object for the default path
      
      {
      [path with original name]: {
      default: path with current name
      }
      }
      */

      const assetKeyAddress = filteredURLs[targetAsset];
      const assetURL = assetURLs[assetKeyAddress];

      const element = getElement({
        key,
        index,
        assetURL,
        offsetX,
        offsetY,
        animatable,
        duplicateElement,
        elementStyle,
        duplicateElementStyle,
        elementRandomStyle,
        elementMouseEnterStyle,
        elementMouseLeaveStyle,
        elementMouseDownStyle,
        elementMouseUpStyle,
        elementClickStyle,
      });

      groupArr.push(element);
    }

    return groupArr;
  };

  const getElements = () => {
    const assetURLs = import.meta.glob("../../assets/*/*", {
      eager: true,
      import: "default",
    });

    const elementsArr = Object.entries(elements).map(([key, value]) =>
      getElementsGroup({ key, value, assetURLs }),
    );

    return elementsArr;
  };

  const layer = (
    <div
      key={`layer_${level}`}
      className={`${styles.layer} layer_${level}`}
      style={{ ...layerStyles }}
    >
      {getElements()}
    </div>
  );

  return duplicateLayer ? (
    <>
      {layer}
      {cloneElement(layer, {
        style: {
          ...duplicatedLayerStyles,
        },
        key: `layer_${level}_duplicate`,
      })}
    </>
  ) : (
    layer
  );
}

/*
   

    console.log(assets);

    const elementsArr = [];

    const { top, left } = getViewPortSize();

    for (let i = 0; i < config.rocks; i++) {
      const maxRockAsset = assetData.rocks;

      const assetURL = new URL(
        `../../assets/rocks/${getRandomNum({ min: 1, max: maxRockAsset })}.png`,
        import.meta.url,
      ).href;

      elementsArr.push(
        <img
          key={v4()}
          src={assetURL}
          alt="Image of a rock"
          className={styles.decor}
          style={{
            top: `${getRandomNum({
              min: 0,
              max: top - 75,
            })}px`,
            left: `${getRandomNum({
              min: 0,
              max: left - 75,
            })}px`,
          }}
        />,
      );
    }

*/
