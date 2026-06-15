import { COLORS, type Category } from '../data/colors';
import styles from './SummaryRow.module.css';

export interface SummaryItem {
  category: Category;
  score: number;
  icon: string;
}

interface SummaryRowProps {
  item: SummaryItem;
}

export function SummaryRow({ item }: SummaryRowProps) {
  return (
    <li
      className={styles.row}
      style={{ '--cat-color': COLORS[item.category] } as React.CSSProperties}
    >
      <img className={styles.icon} src={item.icon} alt="" />
      <span className={styles.category}>{item.category}</span>
      <span className={styles.score}>
        <strong>{item.score}</strong>
        <span className={styles.scoreSuffix}> / 100</span>
      </span>
    </li>
  );
}
