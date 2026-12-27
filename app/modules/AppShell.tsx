import { useId, useRef, type ReactNode } from "react";
import { NavLink } from "react-router";
import BrandMark from "./BrandMark";

function Help() {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <>
      <button
        type="button"
        className="help-button"
        aria-haspopup="dialog"
        aria-label="Sådan virker det"
        onClick={() => ref.current?.showModal()}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.25" />
          <path d="M9.3 9a2.8 2.8 0 1 1 4.3 2.4c-1.1.7-1.6 1-1.6 2.2M12 16.7v.1" />
        </svg>
        <span>Sådan virker det</span>
      </button>
      <dialog ref={ref} className="help-dialog" aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) ref.current?.close();
        }}
      >
        <div>
          <BrandMark />
          <h2 id={titleId}>Sådan virker det</h2>
          <p>Hvilke ord tror du, kongen siger i sin nytårstale? Søg i listen, eller sortér ordene efter odds.</p>
          <p>Vælg et ord og indtast en indsats. Beregneren ganger indsatsen med oddset og viser din mulige gevinst inklusive indsatsen.</p>
          <p>Du kan ikke placere spil her. Under <strong>Mine spil</strong> kan du slå tidligere registrerede spil op med dit navn.</p>
          <button type="button" className="primary-button" onClick={() => ref.current?.close()}>Forstået</button>
        </div>
      </dialog>
    </>
  );
}

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="page-container site-header-inner">
          <NavLink to="/" className="brand" aria-label="NytårsOdds forside">
            <BrandMark />
            <span>Nytårs<b>Odds</b></span>
          </NavLink>
          <nav className="main-nav" aria-label="Primær navigation">
            <NavLink to="/" end>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
              Alle odds
            </NavLink>
            <NavLink to="/bets">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 5h16a1 1 0 0 1 1 1v3.5a2.5 2.5 0 0 0 0 5V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3.5a2.5 2.5 0 0 0 0-5V6a1 1 0 0 1 1-1ZM15 5v2m0 4v2m0 4v2" />
              </svg>
              Mine spil
            </NavLink>
          </nav>
          <Help />
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer page-container">
        <span>NytårsOdds · Lavet af Rasmus</span>
        <span><b>18+</b> Spil med omtanke</span>
      </footer>
    </div>
  );
}
