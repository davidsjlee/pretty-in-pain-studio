import { store } from "@/content/store";
import { siteTitle } from "@/lib/arcade/site";
import styles from "./store.module.css";

export const metadata = {
  title: `Store | ${siteTitle}`,
};

export default function StorePage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{store.title}</h1>
      <p className={styles.description}>{store.description}</p>
      <ul className={styles.list}>
        {store.items.map((item) => (
          <li key={item.name} className={styles.item}>
            <div className={styles.itemHeader}>
              <span className={styles.itemName}>{item.name}</span>
              <span className={styles.itemPrice}>{item.price}</span>
            </div>
            <p className={styles.itemDescription}>{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
