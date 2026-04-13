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
                    This project has been a meaningful journey for me. It helped me grow my understanding of TypeScript
                    and Next.js, while also enjoying the creative side of building something with care and intention.
                </p>
                <p className={styles.storyText}>
                    I naturally enjoy exploring how things work behind the scenes — often spending quiet evenings
                    learning, refining, and improving. Coming from a background in music and sport, I value rhythm,
                    discipline, and creativity, which I try to bring into my work.
                </p>
                <p className={styles.storyText}>
                    More than anything, this project reflects my curiosity, my commitment to craft, and where I want to go next.
                </p>
            </section>
        </div>
    );
}
