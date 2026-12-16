"use client";

import { useState } from "react";

export default function HardwareCompare() {
    const [price, setPrice] = useState(500);
    const [score, setScore] = useState(10000);

    return (
        <main style={{ padding: 32, fontFamily: "Arial" }}>
            <h1>Hardware Value Calculator</h1>

            <p>Component price ($)</p>
            <input type="number" min="1" value={price}
                onChange={e => setPrice(Number(e.target.value))} />

            <p>Benchmark score</p>
            <input type="number" min="0" value={score}
                onChange={e => setScore(Number(e.target.value))} />

            <h2>Performance per dollar</h2>
            <p>{price > 0 ? (score / price).toFixed(2) : "N/A"}</p>
        </main>
    );
}
