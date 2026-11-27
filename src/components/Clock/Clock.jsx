import styles from "./Clock.module.css";

// Hooks
import { useState, useEffect, useRef } from "react";

// Helpers
import { getTimerText } from "../../helpers/getTimerText";

export default function Clock({ mode = "timed", seconds = 0 }) {
  const defaultTime = mode === "timed" ? seconds : 0;

  // States
  const [time, setTime] = useState(defaultTime);

  // Refs
  const timeRef = useRef(defaultTime);

  // Effects
  useEffect(() => {
    if (mode === "halt") return;

    let isMounted = true;

    const updateValue = mode === "timed" ? -1 : 1;

    const updateTimer = () => {
      timeRef.current = timeRef.current + updateValue;

      setTime((prev) => prev + updateValue);
    };

    const delay = () => new Promise((resolve) => setTimeout(resolve, 1000));

    const runTimer = async () => {
      //TODO replace true with winning condition
      while ((mode === "timed" ? timeRef.current >= 1 : true) && isMounted) {
        await delay();

        if (!isMounted) return;

        updateTimer();
      }
    };

    runTimer();

    return () => {
      isMounted = false;
    };
  }, [mode]);

  return (
    <div
      className={`${time <= 15 && time >= 1 && mode === "timed" && styles.timeCloseToOver} 
    ${time <= 0 && mode === "timed" && styles.timeFinished} 
    ${styles.clock}`}
    >
      <p
        className={styles.header}
        style={{
          backgroundColor:
            mode === "timed" ? "rgb(136, 167, 240)" : "rgb(115, 189, 224)",
        }}
      >
        {mode === "timed" ? "Time left" : "Time elasped"}
      </p>
      <p className={styles.time}>{getTimerText({ seconds: time })}</p>
    </div>
  );
}
