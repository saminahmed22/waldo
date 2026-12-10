import styles from "./Dock.module.css";

// Hooks

// Helpers

// Components
import TargetContainer from "../TargetContainer/TargetContainer";
import Clock from "../Clock/Clock";
import LeaderBoard from "../LeaderBoard/LeaderBoard";

// Icons
import timedIcon from "../../assets/icons/timed.svg";
import freeIcon from "../../assets/icons/free.svg";
import exitIcon from "../../assets/icons/exit.svg";

export default function Dock({ mode, setMode }) {
  const modeBtnClickHandle = ({ selectedMode }) => {
    setMode(selectedMode);
  };

  return (
    <div className={styles.dock}>
      {(mode === "timed" || mode === "free") && (
        <>
          <div className={styles.targetsContainer}>
            <div className={styles.targetsContainerHeader}>Targets</div>

            <div className={styles.targetList}>
              <TargetContainer id={5} />
              <TargetContainer id={6} />
              <TargetContainer id={7} />
              <TargetContainer id={8} />
              <TargetContainer id={9} />
            </div>
          </div>

          <Clock mode={mode} seconds={mode === "timed" ? 3 : 0} />

          <button
            onClick={() => {
              setMode("halt");
            }}
            className={styles.exitBtn}
            title="Quit game"
          >
            <img src={exitIcon} alt="Exit icon" />
          </button>
        </>
      )}

      {mode === "halt" && (
        <>
          <div className={styles.gameModeSelectBtnContainer}>
            <button
              onClick={() => {
                modeBtnClickHandle({ selectedMode: "timed" });
              }}
              className={`${styles.timedBtn} ${styles.gameModeSelectBtn}`}
            >
              <img src={timedIcon} alt="Timed icon" />
              Timed mode
            </button>

            <button
              onClick={() => {
                modeBtnClickHandle({ selectedMode: "free" });
              }}
              className={`${styles.freeBtn} ${styles.gameModeSelectBtn}`}
            >
              <img src={freeIcon} alt="Free icon" />
              Free mode
            </button>
          </div>

          <LeaderBoard />
        </>
      )}
    </div>
  );
}
