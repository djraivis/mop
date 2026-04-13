"use client";

import Link from "next/link";
import { tiltHandlers } from "../../../lib/tilt";
import styles from "./CategoryCards.module.css";

const CATEGORIES = [
    { key: "films", label: "Films", href: "/films" },
    { key: "people", label: "People", href: "/people" },
    { key: "planets", label: "Planets", href: "/planets" },
    { key: "species", label: "Species", href: "/species" },
    { key: "starships", label: "Starships", href: "/starships" },
    { key: "vehicles", label: "Vehicles", href: "/vehicles" },
];

export default function CategoryCards() {
    return (
        <div className={styles.wrapper}>
            <h1 className={styles.heading}>Star Wars Explorer</h1>
            <p className={styles.subtitle}>A personal project exploring the Star Wars API — built with Next.js and TypeScript.</p>
            <div className={styles.grid}>
                {CATEGORIES.map((cat, i) => (
                    <Link
                        key={cat.key}
                        href={cat.href}
                        className={styles.card}
                        data-resource={cat.key}
                        style={{ animationDelay: `${i * 0.1}s` }}
                    >
                        <span className={styles.label}>{cat.label}</span>
                        <span className={styles.arrow}>→</span>
                    </Link>
                ))}
            </div>
            <section className={styles.story} aria-label="About this project" {...tiltHandlers}>
                <p className={styles.storyLabel}>About this project</p>
                <p className={styles.storyText}>
                    This project has been a meaningful journey for me. It strengthened my understanding of TypeScript
                    and Next.js while allowing me to enjoy the creative side of building.
                </p>
                <p className={styles.storyText}>
                    I enjoy exploring how things work behind the scenes—learning, refining, and improving. With a
                    background in music and sport, I bring rhythm, discipline, and creativity into my work.
                </p>
                <p className={styles.storyText}>
                    Above all, this project reflects my curiosity, dedication to craft, and where I aim to grow next.
                </p>
            </section>
        </div>
    );
}
