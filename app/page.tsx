import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        Welcome to Next.js 14!
      </h1>
      <p className={styles.subtitle}>
        This is a simple starter template to get you up and running quickly.
      </p>

    </div>
  );
}
