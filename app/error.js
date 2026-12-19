'use client';

export default function ErrorPage({ reset }) {
  return <div className="container archive-page">
    <div className="page-intro" role="alert">
      <span className="eyebrow">Erro</span>
      <h1>Não foi possível carregar esta página.</h1>
      <p>Tente novamente. Se o problema continuar, volte ao início.</p>
      <button type="button" className="button-primary" onClick={() => reset()}>Tentar novamente</button>
    </div>
  </div>;
}
