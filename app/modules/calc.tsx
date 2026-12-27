import { useEffect, useId, useRef, useState } from "react";
import "./calc.css";

type MultiplierCardProps = {
  oddsNumber: number;
  selectedTitle: string;
  example: boolean;
  onClose: () => void;
};

function CalculatorIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="2.75" width="16" height="18.5" rx="3" />
      <path d="M8 7.25h8M8 12h.01M12 12h.01M16 12h.01M8 16.5h.01M12 16.5h.01M16 16.5h.01" />
    </svg>
  );
}

const currency = new Intl.NumberFormat("da-DK", {
  style: "currency",
  currency: "DKK",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export default function MultiplierCard({ oddsNumber, selectedTitle, example, onClose }: MultiplierCardProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const inputId = useId();
  const [stake, setStake] = useState("100");
  const amount = Number(stake.replace(",", "."));
  const invalid = stake !== "" && !/^\d+([.,]\d{0,2})?$/.test(stake);
  const result = invalid || !stake ? "—" : currency.format(amount * oddsNumber);

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, []);

  return (
    <dialog
      className="odds-calculator"
      aria-labelledby={titleId}
      aria-describedby={`${titleId}-selection`}
      ref={dialog}
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="calc-panel">
        <header>
          <CalculatorIcon />
          <h2 id={titleId}>Gevinstberegner</h2>
          <button type="button" aria-label="Luk" onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 6 12 12M6 18 18 6" />
            </svg>
          </button>
        </header>

        <div className="calc-selection" id={`${titleId}-selection`}>
          <strong>{selectedTitle}</strong>
          <span>{example ? "Eksempelodds" : "Odds"} {oddsNumber.toLocaleString("da-DK", { minimumFractionDigits: 2 })}</span>
        </div>

        <label htmlFor={inputId}>
          Din indsats<span className="sr-only"> i kroner</span>
        </label>
        <div className="calc-entry">
          <input
            id={inputId}
            inputMode="decimal"
            autoComplete="off"
            value={stake}
            placeholder="0"
            maxLength={14}
            aria-invalid={invalid}
            aria-describedby={invalid ? `${inputId}-error` : undefined}
            onFocus={(event) => event.target.select()}
            onChange={(event) => setStake(event.target.value)}
          />
          <span aria-hidden="true">kr.</span>
        </div>
        {invalid && (
          <p id={`${inputId}-error`} role="alert">
            Skriv et beløb fra 0 kr. med højst to decimaler.
          </p>
        )}

        <div className="calc-options" role="group" aria-label="Vælg indsats">
          {[50, 100, 250].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setStake(String(preset))}
              aria-pressed={!invalid && amount === preset}
            >
              {preset} kr.
            </button>
          ))}
        </div>

        <output htmlFor={inputId} aria-atomic="true">
          Mulig gevinst inkl. indsats
          <strong key={result}>{result}</strong>
        </output>
        <p>Beregningen er vejledende og gemmer ikke et spil.</p>
      </div>
    </dialog>
  );
}
