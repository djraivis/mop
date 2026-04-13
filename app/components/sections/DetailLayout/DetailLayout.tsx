import styles from "./DetailLayout.module.css";

export default function DetailLayout({
    main,
    aside,
}: {
    main: React.ReactNode;
    aside?: React.ReactNode;
}) {
    return (
        <div className={aside ? styles.layout : styles.solo}>
            <div className={styles.main}>{main}</div>
            {aside && <aside className={styles.aside}>{aside}</aside>}
        </div>
    );
}
