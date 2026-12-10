import styles from "./Layer.module.css";

// Hooks
import { useState, useRef, useEffect } from "react";

// Helpers
import { getRandomNum } from "../../helpers/getRandomNum";
import getViewPortSize from "../../helpers/getViewPortSize";

/*
Element options: count, randomOrder, offsetX, offsetY, elementStyle
*/
export default function Layer({ level = 1, elements = {}, layerStyles = {} }) {
  // states
  const [viewPortSize, setViewPortSize] = useState(getViewPortSize());
  const [elementFamily, setElementFamily] = useState({});

  const caseOverlap = ({ aEnd, bStart }) => {
    return bStart - aEnd < 0;
  };

  const checkIfOverlapping = ({ x, y }) => {
    // Check if overlapping horizontally on the right side
    // Element A
    const aTopLeft = [100, 100];
    const aTopRight = [175, 100];
    const aBottomLeft = [100, 175];
    const aBottomRight = [175, 175];

    // Element B
    const bTopLeft = [50, 50];
    const bTopRight = [125, 100];
    const bBottomLeft = [100, 125];
    const bBottomRight = [125, 125];

    const verdict = caseOverlap({ aEnd: 10, bStart: 5 });
    if (!verdict) {
      caseOverlap({ aEnd: 5, bStart: 10 });
    }

    console.log(verdict);

    return false;
  };

  const getPositions = ({ offsetX, offsetY }) => {
    let isOverlapping, x, y;

    do {
      x = getRandomNum({ min: 0, max: viewPortSize.left - offsetX });
      y = getRandomNum({ min: 0, max: viewPortSize.top - offsetY });

      isOverlapping = checkIfOverlapping({ x, y });
    } while (isOverlapping);

    return { x, y };
  };

  const getElement = ({
    key,

    index,
    assetURL,
    offsetX = 0,
    offsetY = 0,
    elementStyle,
    elementRandomStyle = () => {},
  }) => {
    const elementID = `${key}_${index}`;
    const { x: posX, y: posY } = getPositions({ offsetX, offsetY });

    setElementFamily((prev) => ({
      ...prev,
      [elementID]: [posX, posY],
    }));

    return (
      <img
        key={elementID}
        src={assetURL}
        alt={`A ${key.slice(0, -1)}`} // Asset names are saved in plural forms, e.g., "rocks" -> "rock"
        className={styles.decor}
        style={{
          top: `${posY}px`,
          left: `${posX}px`,

          ...elementRandomStyle(),

          ...elementStyle,
        }}
      />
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
      elementStyle,
      elementRandomStyle,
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

      if (randomOrder) {
        targetAsset = getRandomNum({ min: 1, max: maxAssetCount });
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
        elementStyle,
        elementRandomStyle,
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

  return (
    <div
      className={styles.layer}
      style={{ zIndex: 100 - level * 2, ...layerStyles }}
    >
      {getElements()}
    </div>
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
