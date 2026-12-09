import styles from "./LeaderBoard.module.css";

// Hooks
import { useState, useEffect } from "react";

// API
import fetchLeaderboard from "../../api/leaderboardAPI.js";

// Icons
import trophyIcon from "../../assets/icons/trophy.svg";
import refreshIcon from "../../assets/icons/refresh.svg";

export default function LeaderBoard() {
  const [contestants, setContestants] = useState([
    { username: "Samin", time: "50" },
    { username: "Pamin", time: "70" },
  ]);

  const [requireFetch, setRequireFetch] = useState(true);

  // Effects
  useEffect(() => {
    if (!requireFetch) return;

    const fetchFunc = async () => {
      const data = await fetchLeaderboard();

      setContestants(data.participents);
      setRequireFetch(false);
    };

    fetchFunc();
  }, [requireFetch]);

  const getContestantsCards = () => {
    const cards = contestants.map((contestantObj, index) => (
      <tr
        className={styles.tr}
        key={`${contestantObj.time}_${contestantObj.username}_${index}`}
      >
        <td className={`${styles.rankCell} ${styles.td}`}>{index + 1}</td>
        <td className={`${styles.nameCell} ${styles.td}`}>
          {contestantObj.username}
        </td>
        <td className={`${styles.timeCell} ${styles.td}`}>
          {contestantObj.time}s
        </td>
      </tr>
    ));

    return cards;
  };

  const handleRefreshBtnClick = () => {
    setRequireFetch(true);
  };

  return (
    <div className={styles.LeaderBoard}>
      <button
        className={styles.leaderBoardToggleBtn}
        commandfor="leaderBoardPopover"
        command="toggle-popover"
      >
        <img src={trophyIcon} alt="Trophy icon" />
      </button>

      <div
        className={styles.leaderBoardPopover}
        id="leaderBoardPopover"
        popover="auto"
      >
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <img src={trophyIcon} alt="Trophy icon" />
            <h1>Leaderboard</h1>
          </div>

          <button
            className={`${styles.refreshBtn}`}
            title="Refresh"
            onClick={handleRefreshBtnClick}
            disabled={requireFetch}
            aria-label="Refresh"
          >
            <img
              className={`${requireFetch && styles.fetching} `}
              src={refreshIcon}
              alt="Refresh Icon"
            />
          </button>
        </div>

        <div className={styles.list}>
          {contestants ? (
            <>
              <div className={styles.tableHeader}>
                <p className={`${styles.rankHeader} ${styles.th}`}>Rank</p>
                <p className={`${styles.nameHeader} ${styles.th}`}>Name</p>
                <p className={`${styles.timeHeader} ${styles.th}`}>Time</p>
              </div>

              <table className={styles.table}>
                <tbody>{getContestantsCards()}</tbody>
              </table>
            </>
          ) : (
            <p className={styles.errorMessage}>An error occured.</p>
          )}
        </div>
      </div>
    </div>
  );
}
