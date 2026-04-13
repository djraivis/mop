import styles from "./Main.module.css";

export default function Main({
    children,
    lockToViewport = false,
    topAlign = false,
}: {
    children: React.ReactNode;
    lockToViewport?: boolean;
    topAlign?: boolean;
}) {
    const classes = [
        styles.main,
        lockToViewport ? styles.locked : "",
        topAlign ? styles.topAlign : "",
    ].filter(Boolean).join(" ");
    return (
        <main className={classes}>
            {children}
        </main>
    );
}
