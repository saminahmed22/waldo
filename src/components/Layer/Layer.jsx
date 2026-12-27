import styles from "./Layer.module.css";

// Hooks
import { useState, useEffect, cloneElement, Fragment } from "react";

// Helpers
import { getRandomNum } from "../../helpers/getRandomNum";
import getViewPortSize from "../../helpers/getViewPortSize";
import getPoissionSamplings from "../../helpers/possion";
import { PathGenerator } from "../../helpers/pathGenerator";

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
  const [viewPortSize] = useState(getViewPortSize());

  //#region Effects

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
  }, [layerAnimatable, layerAnimatableStyles, level]);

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
          duration: 150_000,
          iterations: Infinity,
          fill: "forwards",
        },
      );
    };

    Object.entries(elements).forEach(([key, value]) => {
      if (value.animatable) {
        const targetElements = document.querySelectorAll(`.${key}`);

        targetElements.forEach((targetElement) => {
          attachSwimAnimation({ targetElement });
        });
      }
    });
  }, [elements]);
  //#endregion
  const uniquePositions = getPoissionSamplings({
    height: viewPortSize.top,
    width: viewPortSize.left,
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
    generator,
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

    const { posX, posY } = getPositions();

    const offsetPath = animatable
      ? generator.generate({
          posX,
          posY,
          angle: getRandomNum({ min: 0, max: 360 }),
          steps: 15,
        })
      : null;

    const { randomStylesForOriginal, randomStylesForDuplicate } =
      elementRandomStyle();

    const element = (
      <img
        key={elementID}
        src={assetURL}
        alt={`A ${key.slice(0, -1)}`} // Asset names are saved in plural forms, e.g. "rocks" -> "rock"
        className={`${elementID} ${key}`}
        style={{
          ...(!animatable && {
            left: `${posX}px`,
            top: `${posY}px`,
          }),

          ...(animatable && {
            offsetPath: `path('${offsetPath}')`,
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
    let { count, adjustCountBasedOnViewPortSize, randomOrder } = value;

    const maxAssetCount = assetURLs.length;

    // Adjust count based on viewport size
    if (
      adjustCountBasedOnViewPortSize &&
      (viewPortSize.left < 800 || viewPortSize.top < 500)
    ) {
      count = Math.floor(count / 2);

      if (count < 1) {
        count = 1;
      }
    }

    const generator = new PathGenerator({
      height: viewPortSize.top,
      width: viewPortSize.left,
      padding: 75,
      favourableAngleRange: 60,
    });

    const groupArr = [];

    for (let index = 0; index < count; index++) {
      if (!uniquePositions.length) break;

      let targetAsset = randomOrder
        ? getRandomNum({ min: 0, max: maxAssetCount - 1 })
        : index < maxAssetCount - 1
          ? index
          : index % maxAssetCount;

      const assetURL = assetURLs[targetAsset];

      const element = getElement({
        key,
        index,
        assetURL,
        generator,
        ...value,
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

    const elementsArr = Object.entries(elements).map(([key, value]) => {
      /*
      Need to filter since I'm importing all the assets at once

      And again query the assetURLs object for the default path
      
      {
      [path with original name]: {
      default: path with current name
      }
      }
      */
      const filteredURLs = Object.values(assetURLs).filter((address) =>
        address.includes(key),
      );

      return getElementsGroup({ key, value, assetURLs: filteredURLs });
    });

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
    <Fragment>
      {layer}
      {cloneElement(layer, {
        style: {
          ...duplicatedLayerStyles,
        },
        key: `layer_${level}_duplicate`,
      })}
    </Fragment>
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
