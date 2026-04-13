import styles from "./Header.module.css";
import CategoryDropdown from "./CategoryDropdown";

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <h1 className={styles.title}>Star Wars API</h1>
                <CategoryDropdown className={styles.categorySelect} />
            </div>
        </header>
    );
}
