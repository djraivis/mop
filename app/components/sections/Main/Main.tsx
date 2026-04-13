import styles from "./Main.module.css";

export default function Main({
    children,
    lockToViewport = false,
    topAlign = false,
    resource,
}: {
    children: React.ReactNode;
    lockToViewport?: boolean;
    topAlign?: boolean;
    resource?: "films" | "people" | "planets" | "species" | "starships" | "vehicles";
}) {
    const classes = [
        styles.main,
        lockToViewport ? styles.locked : "",
        topAlign ? styles.topAlign : "",
    ].filter(Boolean).join(" ");
    return (
        <main className={classes} data-resource={resource}>
            <div className={styles.frame}>{children}</div>
        </main>
    );
}
