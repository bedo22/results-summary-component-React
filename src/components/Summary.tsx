import { SummaryRow, type SummaryItem } from './SummaryRow';
import styles from './Summary.module.css';

interface SummaryProps {
  items: SummaryItem[];
}

export function Summary({ items }: SummaryProps) {
  return (
    <section className={styles.summary}>
      <h2 className={styles.title}>Summary</h2>

      <ul className={styles.list}>
        {items.map((item) => (
          <SummaryRow key={item.category} item={item} />
        ))}
      </ul>

      <button
        type="button"
        className={styles.continue}
        onClick={() => console.log('Continue')}
      >
        Continue
      </button>
    </section>
  );
}
