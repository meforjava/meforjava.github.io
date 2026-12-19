import Link from 'next/link';

const principles = [
  ['Sobre a Tech Chain', 'A Tech Chain é uma publicação técnica independente sobre computação, engenharia de software e tecnologia aplicada. Valorizamos a profundidade, as evidências e as ideias de engenharia que resistem ao tempo.'],
  ['Abordagem editorial', 'Publicamos menos textos, com mais cuidado: cada um deve definir uma questão técnica real, examinar alternativas e limites e mostrar a origem das evidências. Essa é uma meta editorial, não uma afirmação de que todos os artigos do acervo já a cumprem.'],
  ['Autoria e atribuição', 'Toda publicação deve informar seu autor e a data original de publicação. Contribuições, entrevistas, opiniões e eventuais relações comerciais devem ser identificadas com clareza quando aplicável.'],
  ['Fontes e verificação', 'Afirmações técnicas devem ser sustentadas por fontes primárias ou evidências reproduzíveis. Exemplos hipotéticos são identificados como tais; estudos de caso reais exigem registros verificáveis da implementação.'],
  ['Revisão e independência', 'A Tech Chain conta com uma equipe de revisão de dez especialistas. Dois especialistas revisam cada novo artigo, e ambos precisam aprová-lo antes da publicação; caso contrário, a submissão é recusada. Esse processo não equivale à revisão acadêmica por pares, e não afirmamos que os artigos do acervo passaram por ele. Relações comerciais e uso substancial de IA devem ser informados quando afetarem uma publicação.'],
  ['Correções e transparência', 'Leitores podem comunicar erros pela página de contato. Alterações substanciais devem preservar a data de publicação e, quando pertinente, indicar quando o texto foi atualizado.'],
  ['Sugestões de pauta e contato', 'Sugestões de pauta e pedidos de correção podem ser enviados pela página de contato. O envio de uma sugestão não garante sua publicação.'],
];

export default function EditorialPage() {
  return <div className="container editorial-page">
    <div className="page-kicker"><Link href="/" className="backlink">← Início</Link></div><header className="page-intro policy-intro"><span className="eyebrow">Publicação / Princípios editoriais</span><h1>A credibilidade começa nos detalhes.</h1><p>Conheça a Tech Chain e os princípios que orientam a publicação. Profundidade antes de volume. Evidências antes de opiniões.</p></header><div className="policy-grid">{principles.map(([title, copy], index) => <section className="policy-card" id={title === 'Autoria e atribuição' ? 'attribution' : undefined} key={title}><span className="policy-num">{String(index + 1).padStart(2, '0')}</span><h2>{title}</h2><p>{copy}</p></section>)}</div><section className="policy-callout"><span className="eyebrow">Contato e transparência</span><h2>Uma conversa começa com uma mensagem.</h2><p>Para sugerir uma pauta, comunicar uma correção ou perguntar sobre um artigo, use o formulário de contato.</p><Link href="/contact" className="button-primary">Entre em contato <span className="arrow" aria-hidden="true">↗</span></Link></section></div>;
}
