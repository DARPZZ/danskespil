import { useEffect, useState } from "react";
import "./countdown.css";

const yearInCopenhagen = new Intl.DateTimeFormat("da-DK", {
  year: "numeric",
  timeZone: "Europe/Copenhagen",
});

export function speechYear(date: Date): number {
  return Number(yearInCopenhagen.format(date));
}

function secondsUntilSpeech(now: Date) {
  // Denmark observes CET (UTC+1) on New Year's Eve.
  const start = Date.UTC(speechYear(now), 11, 31, 17);
  return Math.ceil((start - now.getTime()) / 1000);
}

const labels = ["Dage", "Timer", "Minutter", "Sekunder"];

export default function Countdown() {
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    let timer: number;
    function tick() {
      const now = new Date();
      setSeconds(secondsUntilSpeech(now));
      timer = window.setTimeout(tick, 1000 - now.getMilliseconds());
    }
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  if (seconds !== null && seconds <= 0) {
    return <p className="speech-countdown speech-greeting" role="status">Godt nytår!</p>;
  }

  const values = seconds === null ? [] : [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];

  return (
    <div className="speech-countdown" role="timer" aria-label="Tid til kongens nytårstale">
      {labels.map((label, index) => (
        <div className="speech-unit" key={label}>
          <span key={values[index]}>{values[index]?.toString().padStart(2, "0") ?? "–"}</span>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}
