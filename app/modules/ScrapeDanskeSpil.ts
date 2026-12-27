const endpoint = "https://srv589522.hstgr.cloud/fastapi-api/danskespil";

async function fetchRows(url: string, signal?: AbortSignal): Promise<unknown[]> {
  const timeout = AbortSignal.timeout(6_000);
  const response = await fetch(url, {
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Kunne ikke hente data (HTTP ${response.status})`);

  const rows: unknown = await response.json();
  if (!Array.isArray(rows)) throw new Error("Ugyldigt svar");
  return rows;
}

function isRow(row: unknown): row is Record<string, unknown> {
  return row !== null && typeof row === "object" && !Array.isArray(row);
}

function decimal(value: unknown): number {
  if (typeof value === "number") return value;
  if (typeof value !== "string" || !/^\d+([.,]\d+)?$/.test(value.trim())) return NaN;
  return Number(value.replace(",", "."));
}

export async function GetData(signal?: AbortSignal) {
  const rows = await fetchRows(endpoint, signal);
  const odds: { title: string; value: number }[] = [];
  for (const row of rows) {
    if (!isRow(row) || typeof row.title !== "string") continue;
    const title = row.title.trim();
    const value = decimal(row.value);
    if (title && value > 0 && Number.isFinite(value)) odds.push({ title, value });
  }
  if (!odds.length) throw new Error("Ingen tilgængelige odds");
  return odds;
}

export type BetPeriod = "new" | "old";

type Bet = {
  navn_på_bet: string;
  værdi: number;
  penge_på_bet: number | null;
};

export async function GetMyBets(name: string, period: BetPeriod, signal?: AbortSignal): Promise<Bet[]> {
  const trimmed = name.trim();
  if (!trimmed) throw new Error("Indtast et navn");
  const query = new URLSearchParams({ name: trimmed });
  const rows = await fetchRows(`${endpoint}/mybets/${period}?${query}`, signal);

  // A partial list would silently understate the player's totals.
  return rows.map((row) => {
    if (!isRow(row) || typeof row.navn_på_bet !== "string") throw new Error("Ugyldigt spil");
    const title = row.navn_på_bet.trim();
    const odds = decimal(row.værdi);
    // Archived bets may have odds without a recorded stake.
    const stake = row.penge_på_bet == null ? null : decimal(row.penge_på_bet);
    if (!title || !Number.isFinite(odds) || odds <= 0) throw new Error("Ugyldigt spil");
    if (stake !== null && (stake < 0 || !Number.isFinite(odds * stake))) {
      throw new Error("Ugyldigt spil");
    }
    return { navn_på_bet: title, værdi: odds, penge_på_bet: stake };
  });
}
