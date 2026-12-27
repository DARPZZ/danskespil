import type { CSSProperties } from "react";
import TopicIcon, { getCategory, topicColor } from "./TopicIcon";

type CardProps = {
  title: string;
  value: number;
  index: number;
} & (
  | { onClick: () => void }
  | { pengePåBet: string | null; muligGevinst: string | null }
);

const format = new Intl.NumberFormat("da-DK", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export default function Card(props: CardProps) {
  const { title, value, index } = props;
  const style = {
    "--topic": topicColor(title),
    "--card-delay": Math.min(index, 8) * 40 + "ms",
  } as CSSProperties;
  const content = (
    <>
      <span className="topic-icon"><TopicIcon title={title} /></span>
      <span className="card-title">
        <strong>{title}</strong>
        <small>{getCategory(title)}</small>
      </span>
      <span className="card-price"><span className="sr-only">Odds </span>{format.format(value)}</span>
    </>
  );

  if ("pengePåBet" in props) {
    return (
      <article className="odds-card" style={style}>
        {content}
        {props.pengePåBet !== null && props.muligGevinst !== null && (
          <dl className="bet-return">
            <div><dt>Indsats</dt><dd>{props.pengePåBet}</dd></div>
            <div><dt>Mulig gevinst</dt><dd>{props.muligGevinst}</dd></div>
          </dl>
        )}
      </article>
    );
  }
  return (
    <button type="button" className="odds-card" style={style}
      onClick={props.onClick} aria-haspopup="dialog">
      {content}
    </button>
  );
}
