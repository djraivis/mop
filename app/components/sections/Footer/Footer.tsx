import styles from "./Footer.module.css";

export default function Footer({ githubUrl = "https://github.com" }: { githubUrl?: string }) {
    return (
        <footer className={styles.footer} aria-label="Project links">
            <a
                className={styles.githubLink}
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
            >
                View project on GitHub
            </a>
            <p className={styles.text}>© {new Date().getFullYear()} Star Wars Explorer</p>
        </footer>
    );
}
