"use client";

import { useEffect, useState } from "react";
import styles from "./StarField.module.css";

type Star = {
    id: number;
    x: number;
    y: number;
    r: number;
    opHigh: number;
    opLow: number;
    duration: number;
    delay: number;
};

function generateStars(count: number): Star[] {
    return Array.from({ length: count }, (_, i) => {
        const opHigh = Math.random() * 0.55 + 0.25;
        return {
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            r: Math.random() * 1.4 + 0.3,
            opHigh,
            opLow: opHigh * 0.12,
            duration: Math.random() * 5 + 3,
            delay: -(Math.random() * 8),
        };
    });
}

export default function StarField({ count = 180 }: { count?: number }) {
    const [stars, setStars] = useState<Star[]>([]);

    useEffect(() => {
        setStars(generateStars(count));
    }, [count]);

    return (
        <svg
            className={styles.field}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
        >
            {stars.map((star) => (
                <circle
                    key={star.id}
                    cx={`${star.x}%`}
                    cy={`${star.y}%`}
                    r={star.r}
                    fill="white"
                    className={styles.star}
                    style={{
                        "--op-high": star.opHigh,
                        "--op-low": star.opLow,
                        animationDuration: `${star.duration}s`,
                        animationDelay: `${star.delay}s`,
                    } as React.CSSProperties}
                />
            ))}
        </svg>
    );
}
