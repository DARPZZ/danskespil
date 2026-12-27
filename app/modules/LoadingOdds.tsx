import "./loading-odds.css";

interface LoadingOddsProps {
  message?: string;
}

export default function LoadingOdds({ message = "Henter nytårsaftenens odds" }: LoadingOddsProps) {
  return (
    <div className="loading-odds" role="status">
      <span className="sr-only">{message}</span>
      {[0, 1, 2, 3, 4, 5].map((item) => (
        <div className="loading-odds-card" key={item} aria-hidden="true">
          <span className="loading-odds-icon" />
          <span className="loading-odds-text" />
          <span className="loading-odds-value" />
        </div>
      ))}
    </div>
  );
}
