import Link from 'next/link';
import InstitutionalPage from '../components/InstitutionalPage';

const description = 'Condições para ler, citar e reutilizar o conteúdo editorial e técnico da Tech Chain.';
export const metadata = {
  title: 'Termos de Uso | Tech Chain',
  description,
  alternates: { canonical: '/terms-of-use' },
  openGraph: { type: 'website', locale: 'pt_BR', title: 'Termos de Uso | Tech Chain', description, url: '/terms-of-use' },
};

export default function TermsOfUse() {
  return <InstitutionalPage label="Publicação / Termos" title="Termos de Uso" intro="Condições para acessar, citar e reutilizar o conteúdo editorial e os exemplos técnicos da Tech Chain." date="2026-12-03">
    <section><h2>Natureza da publicação</h2><p>A Tech Chain é uma publicação técnica independente. Seus artigos oferecem cobertura, explicações e análises para leitores interessados em engenharia e tecnologia. São publicados para fins informativos e educacionais.</p></section>
    <section><h2>Direitos autorais e outros direitos</h2><p>O trabalho editorial original é protegido pela legislação de direitos autorais aplicável. Colaboradores podem conservar direitos sobre suas próprias obras. Fotografias, ilustrações, citações, publicações referenciadas, marcas e outros materiais de terceiros continuam sujeitos aos direitos e licenças de seus respectivos titulares. Sua inclusão na Tech Chain não transfere esses direitos à publicação nem aos leitores.</p><p>Código-fonte e exemplos técnicos podem ter licenças próprias quando identificadas. A licença de um repositório, de um projeto original ou indicada junto a uma obra específica rege esse material; esta página não concede uma licença geral de código aberto ou Creative Commons para o site.</p></section>
    <section><h2>Citação e reutilização</h2><p>Você pode criar links para os artigos e citá-los com atribuição adequada. O uso educacional ou acadêmico e as citações estão sujeitos às exceções previstas na legislação de direitos autorais aplicável e aos direitos do titular do material. A reprodução ou redistribuição de um artigo completo, imagem ou outra obra protegida, inclusive para fins comerciais, pode exigir autorização, salvo quando permitida por uma licença específica ou exceção legal.</p><p>Antes de reutilizar exemplos técnicos, verifique a licença correspondente e as dependências de terceiros. Para dúvidas sobre autorização ou atribuição, use a <Link href="/contact">página de contato</Link>.</p></section>
    <section><h2>Informações técnicas</h2><p>Exemplos técnicos e análises podem depender de uma versão, ambiente ou conjunto de premissas específicos. Avalie-os de forma independente antes de usá-los em produção e consulte a documentação atual e as implicações de segurança. A Tech Chain procura corrigir erros relevantes, mas a publicação não garante que um exemplo seja adequado a todos os usos.</p></section>
    <section><h2>Recursos externos</h2><p>Links e citações ajudam os leitores a examinar evidências e contexto. Sites externos e recursos com licenças próprias são controlados por seus respectivos operadores. Um link não transfere a responsabilidade pelo conteúdo nem altera os termos de licença desses recursos.</p></section>
    <section><h2>Legislação, dúvidas e atualizações</h2><p>Direitos e obrigações legais dependem da legislação aplicável às partes e às circunstâncias. Estes termos não designam um foro exclusivo nem limitam proteções obrigatórias disponíveis aos leitores. Para dúvidas sobre estes termos, correções ou autorizações, use a <Link href="/contact">página de contato</Link>. Alterações destes termos serão datadas e publicadas aqui.</p></section>
  </InstitutionalPage>;
}
