"use client";

import { usePathname } from "next/navigation";
import styles from "./PlanetOrnaments.module.css";

export default function PlanetOrnaments() {
    const pathname = usePathname();
    const isHome = pathname === "/";

    return (
        <>
            {isHome ? (
                <div className={styles.auroraWrap} aria-hidden="true">
                    <div className={`${styles.auroraRibbon} ${styles.auroraA}`} />
                    <div className={`${styles.auroraRibbon} ${styles.auroraB}`} />
                    <div className={`${styles.auroraRibbon} ${styles.auroraC}`} />
                </div>
            ) : null}

            <div className={`${styles.wrapper} ${isHome ? styles.homePlanets : styles.nonHomePlanets}`} aria-hidden="true">
                <svg
                    className={`${styles.planet} ${styles.planetLarge}`}
                    viewBox="0 0 320 320"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <radialGradient id="planetLargeBody" cx="35%" cy="30%" r="70%">
                            <stop offset="0%" stopColor="rgba(132, 238, 255, 0.45)" />
                            <stop offset="55%" stopColor="rgba(70, 166, 210, 0.28)" />
                            <stop offset="100%" stopColor="rgba(10, 28, 56, 0.2)" />
                        </radialGradient>
                        <radialGradient id="planetLargeGloss" cx="30%" cy="20%" r="65%">
                            <stop offset="0%" stopColor="rgba(226, 249, 255, 0.55)" />
                            <stop offset="42%" stopColor="rgba(180, 235, 255, 0.18)" />
                            <stop offset="100%" stopColor="rgba(180, 235, 255, 0)" />
                        </radialGradient>
                        <linearGradient id="planetLargeRing" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="rgba(154, 235, 255, 0.28)" />
                            <stop offset="50%" stopColor="rgba(154, 235, 255, 0.05)" />
                            <stop offset="100%" stopColor="rgba(154, 235, 255, 0.22)" />
                        </linearGradient>
                    </defs>

                    <g className={styles.bodySpin}>
                        <ellipse cx="162" cy="176" rx="126" ry="35" fill="none" stroke="url(#planetLargeRing)" strokeWidth="5" />
                        <circle cx="160" cy="160" r="110" fill="url(#planetLargeBody)" />
                        <circle cx="136" cy="118" r="63" fill="url(#planetLargeGloss)" />
                        <circle cx="160" cy="160" r="110" className={styles.edgeStroke} />
                    </g>
                </svg>

                <svg
                    className={`${styles.planet} ${styles.planetSmall}`}
                    viewBox="0 0 240 240"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <radialGradient id="planetSmallBody" cx="35%" cy="30%" r="70%">
                            <stop offset="0%" stopColor="rgba(185, 215, 255, 0.35)" />
                            <stop offset="60%" stopColor="rgba(106, 120, 218, 0.2)" />
                            <stop offset="100%" stopColor="rgba(20, 30, 76, 0.15)" />
                        </radialGradient>
                        <radialGradient id="planetSmallGloss" cx="30%" cy="22%" r="62%">
                            <stop offset="0%" stopColor="rgba(230, 240, 255, 0.45)" />
                            <stop offset="44%" stopColor="rgba(220, 236, 255, 0.14)" />
                            <stop offset="100%" stopColor="rgba(220, 236, 255, 0)" />
                        </radialGradient>
                    </defs>

                    <g className={styles.bodySpinReverse}>
                        <circle cx="120" cy="120" r="84" fill="url(#planetSmallBody)" />
                        <circle cx="102" cy="92" r="46" fill="url(#planetSmallGloss)" />
                        <circle cx="120" cy="120" r="84" className={styles.edgeStroke} />
                    </g>
                </svg>
            </div>
        </>
    );
}
