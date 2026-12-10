import styles from "./Fish.module.css";

// Hooks
import { useEffect, useRef } from "react";

// Helpers
import { getTargetPositions } from "../../helpers/math";

export default function Fish({
  fishId = null,
  topPos = 0,
  leftPos = 0,
  angle = 0,
}) {
  if (!fishId && fishId !== 0) {
    throw new Error("No fishId has been provided.");
  }

  // Refs
  const fishRef = useRef();
  const statusRef = useRef({
    xPos: leftPos,
    yPos: topPos,
    angle,
    targetXPos: null,
    targetYPos: null,
  });

  // Effects
  // AnimateEffect
  useEffect(() => {
    const fishRefVar = fishRef.current;

    if (!fishRefVar) return;

    // // Distance is 10000000000
    // // Speed is 500000000
    // // time = d/s
    // const triggerSwim = ({ targetTopPos, targetLeftPost, angle = 70 }) => {
    //   console.log("Called");
    //   console.log(targetTopPos);
    //   console.log(targetLeftPost);
    //   console.log(angle);

    //   const currentRotateValue = Number(
    //     fishRefVar.style.rotate.replace("deg", ""),
    //   );

    //   const animateObj = fishRefVar.animate(
    //     [
    //       // { rotate: `${currentRotateValue}deg`, offset: 0.9 },
    //       {
    //         top: `${targetTopPos}px`,
    //         left: `${targetLeftPost}px`,
    //         // rotate: `${currentRotateValue + angle}deg`,
    //       },
    //     ],

    //     {
    //       // sync options
    //       duration: 1,
    //       iterations: 1,
    //       fill: "forwards",
    //       easing: "linear",
    //     },
    //   );

    //   return animateObj;
    // };

    // const animationFlow = () => {
    //   const { finalPos } = calculateValues({
    //     topPos: fishStatusRef.current.topPos,
    //     leftPos: fishStatusRef.current.leftPos,
    //     angle: fishStatusRef.current.angle,
    //   });

    //   const swimAnimateObj = triggerSwim({
    //     targetTopPos: finalPos.top - 75,
    //     targetLeftPost: finalPos.left - 75,
    //     angle: getRandomAngle(),
    //   });

    //   return swimAnimateObj;
    // };

    // const swimAnimateObj = animationFlow();

    // swimAnimateObj.finished.then(() => {
    //   swimAnimateObj.commitStyles(); // writes the final transform into element.style
    //   swimAnimateObj.cancel(); // release the animation; the inline style stays
    // });

    const orchestrator = () => {
      const targetPos = getTargetPositions({ topPos, leftPos, angle });
    };

    orchestrator();
  }, [topPos, leftPos, angle]);

  const gifURL = new URL(
    `../../assets/fishies/${fishId}/anim.gif`,
    import.meta.url,
  ).href;

  return (
    <>
      <img
        className={`${styles.fish} ${styles.fishOne}`}
        src={gifURL}
        style={{
          top: `${topPos}px`,
          left: `${leftPos}px`,
          rotate: `${angle}deg`,
        }}
        alt={`Image of a fish`}
        ref={fishRef}
        draggable="false"
      />
    </>
  );
}

/*


1.  pick an initial random position, and an angle. 
    e.g., position : {top: 100px, left: 315px}, angle: 35deg

2.  Check for all the borders and calulate the distance.

3.  When ever the fish reaches the 20% threshold for any of the 4 borders, trigger the rotation function. 

4. The rotation function will select another random angle. Afterwards, it will trigger the distance function.

5. The distance function, as earlier, will calculate the distance of the fish from all the borders.


1.  getRandomAngle()
2.  getDistance()

3.  triggerSwimAnimation() after it reaches to the threshold, it will change the swin animation adjusting the direction,
     bottom or left values etc
4.  listener()

Here 4 core function will be at play:
1. The distance calulator: Calculate the distance of the fish from all of the four borders,
    also provide the 20% threshold value for each direction.

2. The rotator: Will pick a random angle, at least (+/-)20deg from the previous one, and trigger an rotating animation.

3. The listener: It will actively listen the movement of the fish and trigger the rotator based on the threshold value given by the
    distance calulator

4. Swim animation.





I need to create a bordering area based on it's current position. A 75x75sq area

rect.top + window.scrollY -> the absolute positioning for the fish, but the edge.

so what ever value I get adding 75 will give me for both top edges and left edges

top: starting = 570px, end= 645px
left:  starting = 356px, end= 431px


overlap width = min(x_end of A, x_end of B) − max(x_start of A, x_start of B)
overlap height = min(y_end of A, y_end of B) − max(y_start of A, y_start of B)
If either is zero or negative, there is no overlap (use 0). Otherwise overlap area = overlap width × overlap height.

if fishes or threshold overlaps trigger change direction and reinitiate the swim animatiom
*/
