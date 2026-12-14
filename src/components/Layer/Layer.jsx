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
  elements = {},
  layerStyles = {},
  duplicatedLayerStyles = {},
}) {
  // states
  const [viewPortSize, setViewPortSize] = useState(getViewPortSize());

  const uniquePositions = getPoissionSamplings({
    height: viewPortSize.top - 75,
    width: viewPortSize.left - 75,
    radius: 60,
  });

  const getPositions = ({ offsetX, offsetY }) => {
    const randomIndex = getRandomNum({
      min: 0,
      max: uniquePositions.length - 1,
    });

    let samplePos = undefined;

    while (!samplePos) {
      samplePos = uniquePositions[randomIndex];
    }

    let [posX, posY] = uniquePositions.splice(randomIndex, 1)[0];

    // Center the position of the element based on the size
    posX = posX;
    posY = posY;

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

    const element = (
      <img
        key={elementID}
        src={assetURL}
        alt={`A ${key.slice(0, -1)}`} // Asset names are saved in plural forms, e.g., "rocks" -> "rock"
        className={styles.decor}
        style={{
          left: `${posX}px`,
          top: `${posY}px`,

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
      className={styles.layer}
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
