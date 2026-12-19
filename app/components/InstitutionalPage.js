import Link from 'next/link';

export default function InstitutionalPage({ label, title, intro, date, children }) {
  return <div className="container editorial-page institutional-page">
    <div className="page-kicker"><Link href="/" className="backlink">← Início</Link></div>
    <article className="institutional-article">
      <header className="page-intro policy-intro">
        <span className="eyebrow">{label}</span>
        <h1>{title}</h1>
        <p>{intro}</p>
        {date && <p className="institutional-date">Em vigor desde <time dateTime={date}>{new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`))}</time></p>}
      </header>
      <div className="institutional-body">{children}</div>
    </article>
  </div>;
}
