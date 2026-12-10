import styles from "./TargetContainer.module.css";

export default function TargetContainer({ id }) {
  const imgURL = new URL(`../../assets/fishies/${id}/anim.gif`, import.meta.url)
    .href;

  return (
    <div className={styles.targetContainer}>
      <img src={imgURL} alt="Fish image" className={styles.targetImg}></img>
    </div>
  );
}
