import { type FormEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import AppShell from "~/modules/AppShell";
import Card from "~/modules/Card";
import LoadingOdds from "~/modules/LoadingOdds";
import { type BetPeriod, GetMyBets } from "~/modules/ScrapeDanskeSpil";
import "./bets.css";

export function meta() {
  return [
    { title: "Mine spil — NytårsOdds" },
    { name: "description", content: "Find dine gemte odds til kongens nytårstale." },
  ];
}

const currency = new Intl.NumberFormat("da-DK", {
  style: "currency",
  currency: "DKK",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const periodLabels = {
  new: "Årets spil",
  old: "Sidste års spil",
};

type BetList = Awaited<ReturnType<typeof GetMyBets>>;
type Lookup =
  | { status: "idle" }
  | { status: "loading" | "error"; name: string }
  | { status: "ready"; name: string; bets: BetList };

function betTotals(bets: BetList) {
  let stake = 0;
  let possibleReturn = 0;
  for (const bet of bets) {
    if (bet.penge_på_bet === null) return null;
    stake += bet.penge_på_bet;
    possibleReturn += bet.værdi * bet.penge_på_bet;
  }
  return { stake, possibleReturn };
}

function useBetLookup(period: BetPeriod) {
  const [lookup, setLookup] = useState<Lookup>({ status: "idle" });

  useEffect(() => {
    if (lookup.status !== "loading") return;
    const { name } = lookup;
    const controller = new AbortController();
    const { signal } = controller;
    GetMyBets(name, period, signal)
      .then((bets) => {
        if (!signal.aborted) setLookup({ status: "ready", name, bets });
      })
      .catch(() => {
        if (!signal.aborted) setLookup({ status: "error", name });
      });
    return () => controller.abort();
  }, [lookup, period]);

  return { period, lookup, setLookup };
}

function BetSection({ period, lookup, setLookup }: ReturnType<typeof useBetLookup>) {
  if (lookup.status === "idle") return null;

  const label = periodLabels[period];
  const bets = lookup.status === "ready" ? lookup.bets : [];
  const totals = bets.length ? betTotals(bets) : null;

  return (
    <section aria-labelledby={`bets-${period}`}>
      <div className="bets-summary" aria-live="polite" aria-atomic="true">
        <h2 id={`bets-${period}`}>{label} for <em>{lookup.name}</em></h2>
        {bets.length > 0 && (
          <dl>
            <div>
              <dt>Antal spil</dt>
              <dd>{bets.length}</dd>
            </div>
            {totals && (
              <>
                <div>
                  <dt>Samlet indsats</dt>
                  <dd>{currency.format(totals.stake)}</dd>
                </div>
                <div>
                  <dt>Mulig gevinst</dt>
                  <dd>{currency.format(totals.possibleReturn)}</dd>
                </div>
              </>
            )}
          </dl>
        )}
      </div>

      {lookup.status === "loading" && <LoadingOdds message={`Henter ${label.toLowerCase()}`} />}

      {lookup.status === "error" && (
        <div className="bets-message" role="alert">
          <p>Vi kunne ikke hente {label.toLowerCase()}.</p>
          <button
            type="button"
            className="primary-button"
            onClick={() => setLookup({ status: "loading", name: lookup.name })}
          >
            Prøv igen
          </button>
        </div>
      )}

      {lookup.status === "ready" && bets.length === 0 && (
        <p className="bets-message" role="status">
          Ingen spil fundet {period === "new" ? "i år" : "sidste år"}.
        </p>
      )}

      {bets.length > 0 && (
        <div className="my-bets-grid">
          {bets.map(({ navn_på_bet, værdi, penge_på_bet }, index) => (
            <Card
              key={`${navn_på_bet}-${index}`}
              title={navn_på_bet}
              value={værdi}
              pengePåBet={penge_på_bet === null ? null : currency.format(penge_på_bet)}
              muligGevinst={penge_på_bet === null ? null : currency.format(værdi * penge_på_bet)}
              index={index}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default function Bets() {
  const nameInput = useRef<HTMLInputElement>(null);
  const [nameValue, setNameValue] = useState("");
  const [remembered, setRemembered] = useState(false);
  const current = useBetLookup("new");
  const previous = useBetLookup("old");
  const loading = [current, previous].some(({ lookup }) =>
    lookup.status === "loading" && lookup.name === nameValue.trim()
  );

  function findBets(name: string) {
    current.setLookup({ status: "loading", name });
    previous.setLookup({ status: "loading", name });
  }

  useEffect(() => {
    try {
      const storedName = localStorage.getItem("Name")?.trim();
      if (storedName) {
        setNameValue(storedName);
        setRemembered(true);
        findBets(storedName);
      }
    } catch {
      // The form also works when browser storage is disabled.
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = nameValue.trim();
    if (!name || loading) return;
    try {
      localStorage.setItem("Name", name);
      setRemembered(true);
    } catch {
      // Remembering the name is optional.
    }
    findBets(name);
  };

  const forgetName = () => {
    try {
      localStorage.removeItem("Name");
      setRemembered(false);
    } catch {
      // Storage may have been blocked since the last lookup.
    }
    setNameValue("");
    current.setLookup({ status: "idle" });
    previous.setLookup({ status: "idle" });
    nameInput.current?.focus();
  };

  return (
    <AppShell>
      <section className="bets-hero">
        <div className="page-container">
          <div className="bets-intro">
            <Link to="/" className="bets-back">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m8 4-6 6 6 6M2 10h16" />
              </svg>
              Alle odds
            </Link>
            <h1>Mine <em>spil</em></h1>
            <p>Se dine spil på kongens nytårstale fra i år og sidste år.</p>

            <form className="bets-form" onSubmit={handleSubmit}>
              <label htmlFor="player-name">Dit navn</label>
              <div className="bets-fields">
                <div className="bets-name">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4.5 20c0-3.5 3-6 7.5-6s7.5 2.5 7.5 6" />
                  </svg>
                  <input
                    ref={nameInput}
                    id="player-name"
                    type="text"
                    autoComplete="name"
                    value={nameValue}
                    onChange={(event) => setNameValue(event.target.value)}
                    placeholder="F.eks. Rasmus"
                    aria-describedby="remember-name"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={!nameValue.trim() || loading}
                >
                  {loading ? "Henter…" : "Find mine spil"}
                </button>
              </div>
              <div className="bets-memory">
                <small id="remember-name">
                  {remembered
                    ? "Navnet er gemt i denne browser."
                    : "Browseren husker dit navn, hvis du tillader lokal lagring."}
                </small>
                {remembered && <button type="button" onClick={forgetName}>Glem navn</button>}
              </div>
            </form>
          </div>
        </div>
      </section>

      <div className="bets-content page-container">
        <BetSection {...current} />
        <BetSection {...previous} />
      </div>
    </AppShell>
  );
}
