"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { tiltHandlers } from "../../../lib/tilt";
import styles from "./CategoryCards.module.css";
import AboutProject from "../AboutProject/AboutProject";

type PlanetConfig = {
    key: string;
    label: string;
    href: string;
    size: number;
    hasRing: boolean;
    driftClass: string;
    spinReverse: boolean;
    spinDuration: string;
    bodyA: string;
    bodyB: string;
    bodyC: string;
    gloss: string;
    edge: string;
    ring: string;
    pos: CSSProperties;
};

const CATEGORIES: PlanetConfig[] = [
    {
        key: "films",
        label: "Films",
        href: "/films",
        size: 140,
        hasRing: true,
        driftClass: "drift1",
        spinReverse: false,
        spinDuration: "50s",
        bodyA: "rgba(255, 228, 125, 0.55)",
        bodyB: "rgba(195, 128, 35, 0.32)",
        bodyC: "rgba(52, 24, 5, 0.18)",
        gloss: "rgba(255, 246, 198, 0.58)",
        edge: "rgba(255, 212, 82, 0.24)",
        ring: "rgba(255, 212, 82, 0.30)",
        pos: { left: "8%", top: "12%" },
    },
    {
        key: "people",
        label: "People",
        href: "/people",
        size: 105,
        hasRing: false,
        driftClass: "drift2",
        spinReverse: true,
        spinDuration: "40s",
        bodyA: "rgba(116, 230, 255, 0.50)",
        bodyB: "rgba(52, 155, 210, 0.28)",
        bodyC: "rgba(8, 26, 56, 0.18)",
        gloss: "rgba(210, 246, 255, 0.54)",
        edge: "rgba(90, 224, 255, 0.22)",
        ring: "",
        pos: { left: "72%", top: "7%" },
    },
    {
        key: "planets",
        label: "Planets",
        href: "/planets",
        size: 120,
        hasRing: false,
        driftClass: "drift3",
        spinReverse: false,
        spinDuration: "58s",
        bodyA: "rgba(138, 255, 116, 0.48)",
        bodyB: "rgba(58, 178, 68, 0.28)",
        bodyC: "rgba(8, 40, 12, 0.18)",
        gloss: "rgba(198, 255, 188, 0.50)",
        edge: "rgba(157, 255, 132, 0.22)",
        ring: "",
        pos: { left: "12%", top: "55%" },
    },
    {
        key: "species",
        label: "Species",
        href: "/species",
        size: 86,
        hasRing: false,
        driftClass: "drift4",
        spinReverse: true,
        spinDuration: "36s",
        bodyA: "rgba(255, 152, 224, 0.48)",
        bodyB: "rgba(198, 76, 174, 0.28)",
        bodyC: "rgba(58, 8, 48, 0.18)",
        gloss: "rgba(255, 212, 246, 0.52)",
        edge: "rgba(255, 143, 219, 0.22)",
        ring: "",
        pos: { left: "78%", top: "50%" },
    },
    {
        key: "starships",
        label: "Starships",
        href: "/starships",
        size: 112,
        hasRing: true,
        driftClass: "drift5",
        spinReverse: false,
        spinDuration: "44s",
        bodyA: "rgba(162, 178, 255, 0.50)",
        bodyB: "rgba(88, 108, 222, 0.28)",
        bodyC: "rgba(12, 16, 70, 0.18)",
        gloss: "rgba(218, 226, 255, 0.52)",
        edge: "rgba(150, 170, 255, 0.22)",
        ring: "rgba(150, 170, 255, 0.28)",
        pos: { left: "46%", top: "30%" },
    },
    {
        key: "vehicles",
        label: "Vehicles",
        href: "/vehicles",
        size: 98,
        hasRing: false,
        driftClass: "drift6",
        spinReverse: true,
        spinDuration: "42s",
        bodyA: "rgba(255, 182, 105, 0.50)",
        bodyB: "rgba(196, 108, 38, 0.30)",
        bodyC: "rgba(52, 20, 5, 0.18)",
        gloss: "rgba(255, 232, 192, 0.52)",
        edge: "rgba(255, 166, 102, 0.22)",
        ring: "",
        pos: { left: "60%", top: "66%" },
    },
];

function PlanetSvg({
    cfg,
    svgClassName,
    spinClassName,
}: {
    cfg: PlanetConfig;
    svgClassName: string;
    spinClassName: string;
}) {
    const { key, size, bodyA, bodyB, bodyC, gloss, edge, hasRing, ring, spinDuration } = cfg;
    return (
        <svg
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
            className={svgClassName}
            style={{ width: size, height: size }}
            aria-hidden="true"
        >
            <defs>
                <radialGradient id={`${key}Body`} cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor={bodyA} />
                    <stop offset="55%" stopColor={bodyB} />
                    <stop offset="100%" stopColor={bodyC} />
                </radialGradient>
                <linearGradient id={`${key}Sheen`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={gloss} />
                    <stop offset="62%" stopColor="rgba(255,255,255,0.16)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>
            </defs>
            <g className={spinClassName} style={{ animationDuration: spinDuration }}>
                {hasRing && ring && (
                    <ellipse
                        cx="102"
                        cy="113"
                        rx="91"
                        ry="25"
                        fill="none"
                        stroke={ring}
                        strokeWidth="4"
                    />
                )}
                <circle cx="100" cy="100" r="80" fill={`url(#${key}Body)`} />
                <ellipse cx="78" cy="68" rx="58" ry="26" fill={`url(#${key}Sheen)`} transform="rotate(-20 78 68)" />
                <ellipse cx="122" cy="126" rx="34" ry="14" fill="rgba(255,255,255,0.05)" transform="rotate(-16 122 126)" />
                <circle cx="100" cy="100" r="80" fill="none" stroke={edge} strokeWidth="1.5" />
            </g>
        </svg>
    );
}

export default function CategoryCards() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.universe}>
                <div className={styles.titleArea}>
                    <h1 className={styles.heading}>Star Wars Explorer</h1>
                    <p className={styles.subtitle}>
                        Explore films, characters, planets, and more!
                    </p>
                </div>
                <div className={styles.planetGrid}>
                    {CATEGORIES.map((cat, i) => (
                        <div
                            key={cat.key}
                            className={`${styles.planetOuter} ${styles[cat.driftClass]}`}
                            data-key={cat.key}
                            style={cat.pos}
                        >
                            <Link
                                href={cat.href}
                                className={styles.planetLink}
                                style={{ animationDelay: `${i * 0.18}s` }}
                            >
                                <PlanetSvg
                                    cfg={cat}
                                    svgClassName={styles.planetSvg}
                                    spinClassName={
                                        cat.spinReverse ? styles.bodySpinReverse : styles.bodySpin
                                    }
                                />
                                <span className={styles.planetLabel}>{cat.label}</span>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
