import { biography } from "@/content/biography";
import { siteTitle } from "@/lib/arcade/site";
import styles from "./biography.module.css";

export const metadata = {
  title: `Biography | ${siteTitle}`,
};

export default function BiographyPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{biography.title}</h1>
      <div className={styles.sections}>
        {biography.sections.map((section) => (
          <section key={section.heading}>
            <h2 className={styles.sectionHeading}>{section.heading}</h2>
            <p className={styles.sectionBody}>{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
