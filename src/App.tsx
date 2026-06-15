import dataRaw from './data/data.json';
import { Result } from './components/Result';
import { Summary } from './components/Summary';
import type { SummaryItem } from './components/SummaryRow';
import styles from './App.module.css';

const data = dataRaw as SummaryItem[];

function App() {
  return (
    <main className={styles.main}>
      <article className={styles.card}>
        <Result />
        <Summary items={data} />
      </article>
    </main>
  );
}

export default App;
