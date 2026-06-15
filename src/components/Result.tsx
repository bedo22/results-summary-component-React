import styles from './Result.module.css';

export function Result() {
  return (
    <section className={styles.result}>
      <h1 className={styles.title}>Your Result</h1>

      <div className={styles.score} aria-label="Your score: 76 of 100">
        <span className={styles.scoreNumber}>76</span>
        <span className={styles.scoreOf}>of 100</span>
      </div>

      <p className={styles.rating}>Great</p>
      <p className={styles.description}>
        You scored higher than 65% of the people who have taken these tests.
      </p>
    </section>
  );
}
