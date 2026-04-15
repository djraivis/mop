"use client";

import styles from "./AboutProject.module.css";
import { tiltHandlers } from "@/app/lib/tilt";

export default function AboutProject() {
    return (
        <section className={styles.story} aria-label="About this project" {...tiltHandlers}>
            <p className={styles.storyLabel}>About this project</p>
            <p className={styles.storyText}>
                This project has been a meaningful journey for me. It helped me grow my understanding of TypeScript
                and Next.js, while also enjoying the creative side of building something with care and intention.
            </p>
            <p className={styles.storyText}>
                I naturally enjoy exploring how things work behind the scenes - often spending quiet evenings
                learning, refining, and improving. Coming from a background in music and sport, I value rhythm,
                discipline, and creativity, which I try to bring into my work.
            </p>
            <p className={styles.storyText}>
                More than anything, this project reflects my curiosity, my commitment to craft, and where I want to go next.
            </p>
        </section>
    );
}
