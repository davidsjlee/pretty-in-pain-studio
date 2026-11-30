import { schedule } from "@/content/schedule";
import { siteTitle } from "@/lib/arcade/site";
import styles from "./schedule.module.css";

export const metadata = {
  title: `Schedule | ${siteTitle}`,
};

export default function SchedulePage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{schedule.title}</h1>
      <p className={styles.description}>{schedule.description}</p>
      <ul className={styles.list}>
        {schedule.entries.map((entry) => (
          <li
            key={`${entry.date}-${entry.event}`}
            className={styles.entry}
          >
            <span className={styles.date}>{entry.date}</span>
            <div>
              <p className={styles.event}>{entry.event}</p>
              <p className={styles.location}>{entry.location}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
