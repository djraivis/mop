import styles from "./PlanetOrnaments.module.css";

export default function PlanetOrnaments() {
    return (
        <div className={styles.scene} aria-hidden="true">
            <div className={styles.auroraLayer}>
                <div className={`${styles.aurora} ${styles.auroraOne}`} />
                <div className={`${styles.aurora} ${styles.auroraTwo}`} />
                <div className={`${styles.aurora} ${styles.auroraThree}`} />
            </div>

            <svg className={styles.horizon} viewBox="0 0 1440 520" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="horizonGlow" cx="50%" cy="0%" r="85%">
                        <stop offset="0%" stopColor="rgba(168, 242, 255, 0.3)" />
                        <stop offset="26%" stopColor="rgba(116, 224, 255, 0.16)" />
                        <stop offset="60%" stopColor="rgba(58, 132, 198, 0.08)" />
                        <stop offset="100%" stopColor="rgba(10, 18, 42, 0)" />
                    </radialGradient>
                    <linearGradient id="horizonBody" x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" stopColor="rgba(20, 42, 72, 0.26)" />
                        <stop offset="52%" stopColor="rgba(6, 16, 34, 0.84)" />
                        <stop offset="100%" stopColor="rgba(0, 0, 0, 0.98)" />
                    </linearGradient>
                    <linearGradient id="rimLight" x1="15%" y1="0%" x2="85%" y2="0%">
                        <stop offset="0%" stopColor="rgba(132, 255, 214, 0)" />
                        <stop offset="18%" stopColor="rgba(132, 255, 214, 0.18)" />
                        <stop offset="50%" stopColor="rgba(133, 232, 255, 0.55)" />
                        <stop offset="82%" stopColor="rgba(192, 145, 255, 0.18)" />
                        <stop offset="100%" stopColor="rgba(192, 145, 255, 0)" />
                    </linearGradient>
                </defs>

                <ellipse cx="720" cy="610" rx="860" ry="290" fill="url(#horizonGlow)" />
                <ellipse cx="760" cy="690" rx="980" ry="360" fill="url(#horizonBody)" />
                <ellipse cx="720" cy="345" rx="515" ry="72" fill="none" stroke="url(#rimLight)" strokeWidth="6" />
            </svg>

            <svg className={styles.orb} viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="orbBody" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="rgba(204, 236, 255, 0.38)" />
                        <stop offset="55%" stopColor="rgba(120, 148, 255, 0.18)" />
                        <stop offset="100%" stopColor="rgba(16, 28, 70, 0.1)" />
                    </radialGradient>
                    <radialGradient id="orbGloss" cx="30%" cy="24%" r="62%">
                        <stop offset="0%" stopColor="rgba(245, 251, 255, 0.44)" />
                        <stop offset="44%" stopColor="rgba(220, 236, 255, 0.12)" />
                        <stop offset="100%" stopColor="rgba(220, 236, 255, 0)" />
                    </radialGradient>
                </defs>

                <g className={styles.orbFloat}>
                    <circle cx="120" cy="120" r="84" fill="url(#orbBody)" />
                    <circle cx="100" cy="92" r="46" fill="url(#orbGloss)" />
                    <circle cx="120" cy="120" r="84" className={styles.edgeStroke} />
                </g>
            </svg>
        </div>
    );
}
