import { useEffect, useMemo, useState } from "react";
import AppShell from "~/modules/AppShell";
import Card from "~/modules/Card";
import Countdown from "~/modules/Countdown";
import Fireworks from "~/modules/Fireworks";
import LoadingOdds from "~/modules/LoadingOdds";
import OddsControls from "~/modules/OddsControls";
import { GetData } from "~/modules/ScrapeDanskeSpil";
import MultiplierCard from "~/modules/calc";
import { examples } from "~/modules/examples";

export function meta() {
  return [
    { title: "NytårsOdds — Kongens nytårstale" },
    {
      name: "description",
      content: "Gå på opdagelse i odds til kongens nytårstale og beregn din mulige gevinst.",
    },
  ];
}

function SpeechHero() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="speech-hero" data-paused={paused}>
      <div className="hero-art" aria-hidden="true" />
      <Fireworks paused={paused} />
      <div className="page-container hero-inner">
        <div className="hero-copy">
          <div className="speech-date">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="3" />
              <path d="M7.5 3v4M16.5 3v4M3 10h18" />
            </svg>
            31. december <span /> kl. 18.00
          </div>
          <h1>Kongens <em>nytårstale</em></h1>
          <p>Hvilke ord siger kongen? Udforsk aftenens odds og beregn din mulige gevinst.</p>
          <Countdown />
        </div>
        <button type="button" className="motion-button" onClick={() => setPaused(!paused)}
          aria-label={paused ? "Start fyrværkeri" : "Sæt fyrværkeri på pause"}
          title={paused ? "Start fyrværkeri" : "Sæt fyrværkeri på pause"}>
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M5 3 17 10 5 17Z" /> : <path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" />}
          </svg>
        </button>
      </div>
    </section>
  );
}

type OddsItem = Awaited<ReturnType<typeof GetData>>[number];

export default function Home() {
  const [data, setData] = useState<OddsItem[]>([]);
  const [selection, setSelection] = useState<OddsItem | null>(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"source" | "low" | "high">("low");
  const [status, setStatus] = useState<"loading" | "ready" | "examples">("loading");

  useEffect(() => {
    if (status !== "loading") return;
    const controller = new AbortController();
    const { signal } = controller;
    GetData(signal)
      .then((result) => {
        if (signal.aborted) return;
        setData(result);
        setStatus("ready");
      })
      .catch(() => {
        if (signal.aborted) return;
        setData(examples);
        setStatus("examples");
      });
    return () => controller.abort();
  }, [status]);

  const visibleOdds = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("da");
    const filtered = data.filter((item) => item.title.toLocaleLowerCase("da").includes(term));
    if (sort === "low") filtered.sort((a, b) => a.value - b.value);
    if (sort === "high") filtered.sort((a, b) => b.value - a.value);
    return filtered;
  }, [data, search, sort]);

  return (
    <AppShell>
      <SpeechHero />
      <section className="odds-section page-container" id="odds" aria-labelledby="odds-title">
        <div className="odds-bar">
          <div className="odds-heading">
            <h2 id="odds-title">{status === "examples" ? "Eksempelodds" : "Alle odds"}</h2>
            <span role="status" className="result-count">
              {status === "loading" ? "…" : visibleOdds.length}
              <span className="sr-only"> resultater</span>
            </span>
            {status === "examples" && (
              <button type="button" className="refresh"
                aria-label="Hent aktuelle odds igen" title="Hent aktuelle odds igen"
                onClick={() => setStatus("loading")}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 5v6h-6M20 11a8 8 0 1 0-1.6 6" />
                </svg>
              </button>
            )}
          </div>
          <OddsControls search={search} onSearch={setSearch} sort={sort} onSort={setSort} />
        </div>

        {status === "loading" ? <LoadingOdds /> : visibleOdds.length ? (
          <div className="odds-grid">
            {visibleOdds.map((item, index) => (
              <Card
                key={item.title + index}
                title={item.title}
                value={item.value}
                index={index}
                onClick={() => setSelection(item)}
              />
            ))}
          </div>
        ) : (
          <div className="error-state">
            <h3>Ingen ord matcher din søgning</h3>
            <button type="button" className="primary-button" onClick={() => setSearch("")}>
              Vis alle odds
            </button>
          </div>
        )}
      </section>

      {selection && (
        <MultiplierCard
          oddsNumber={selection.value}
          selectedTitle={selection.title}
          example={status === "examples"}
          onClose={() => setSelection(null)}
        />
      )}
    </AppShell>
  );
}
