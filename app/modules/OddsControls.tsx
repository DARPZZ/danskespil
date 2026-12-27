import { useRef } from "react";
import "./odds-controls.css";

type SortOrder = "source" | "low" | "high";

type OddsControlsProps = {
  search: string;
  onSearch: (value: string) => void;
  sort: SortOrder;
  onSort: (value: SortOrder) => void;
};

export default function OddsControls({ search, onSearch, sort, onSort }: OddsControlsProps) {
  const searchInput = useRef<HTMLInputElement>(null);

  return (
    <div className="odds-controls">
      <div className="odds-search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="7.5" />
          <path d="m16 16 5 5" />
        </svg>
        <input
          ref={searchInput}
          type="search"
          aria-label="Søg efter ord"
          placeholder="Søg efter ord..."
          value={search}
          onChange={(event) => onSearch(event.target.value)}
        />
        {search && (
          <button
            type="button"
            aria-label="Ryd søgning"
            onClick={() => {
              onSearch("");
              searchInput.current?.focus();
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M6 18 18 6" />
            </svg>
          </button>
        )}
      </div>
      <div className="odds-sort">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6h18M3 12h12M3 18h6" />
        </svg>
        <select
          aria-label="Sortér odds"
          value={sort}
          onChange={(event) => onSort(event.target.value as SortOrder)}
        >
          <option value="source">Oprindelig</option>
          <option value="low">Laveste odds</option>
          <option value="high">Højeste odds</option>
        </select>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}
