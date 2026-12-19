import Link from 'next/link';
import InstitutionalPage from '../components/InstitutionalPage';

const description = 'Como a Tech Chain trata mensagens de contato, dados de acesso, preferências e análise de audiência.';
export const metadata = {
  title: 'Política de Privacidade | Tech Chain',
  description,
  alternates: { canonical: '/privacy-policy' },
  openGraph: { type: 'website', locale: 'pt_BR', title: 'Política de Privacidade | Tech Chain', description, url: '/privacy-policy' },
};

export default function PrivacyPolicy() {
  return <InstitutionalPage label="Publicação / Privacidade" title="Política de Privacidade" intro="Este aviso explica quais dados pessoais estão envolvidos quando você lê a Tech Chain ou entra em contato com a publicação." date="2026-12-03">
    <section><h2>Responsável e abrangência</h2>
      <p>A Tech Chain opera este site. A identidade legal da pessoa ou organização que atua como controladora dos dados ainda não foi publicada. Este aviso abrange o site, seu formulário de contato e a medição opcional de audiência. Dúvidas e solicitações sobre privacidade podem ser enviadas pela <Link href="/contact">página de contato</Link>.</p>
    </section>
    <section><h2>Mensagens de contato</h2>
      <p>O formulário de contato solicita seu nome, endereço de e-mail, assunto e mensagem. Esses campos são obrigatórios para que a publicação possa receber, avaliar e responder à sua solicitação. Sua mensagem pode conter outras informações pessoais que você decida fornecer. O formulário envia esses dados do seu navegador para um banco de dados Supabase; eles não são publicados no site. O Supabase também recebe informações técnicas da requisição quando o formulário é enviado. O esquema do banco registra um identificador da submissão e o momento em que ela foi criada.</p>
      <p>O tratamento da mensagem e seus eventuais desdobramentos se baseia no legítimo interesse da publicação em responder à correspondência, respeitados seus direitos previstos na legislação aplicável. Evite incluir informações sensíveis, a menos que sejam necessárias para sua solicitação.</p>
    </section>
    <section><h2>Acesso ao site, preferências e análise de audiência</h2>
      <p>O carregamento do site necessariamente envia ao provedor de hospedagem informações técnicas da requisição, como endereço IP e cabeçalhos do navegador. O controle de tema salva sua preferência por modo claro ou escuro no armazenamento local do navegador. Uma preferência de análise de audiência também é salva nesse local.</p>
      <p>O Google Analytics é opcional. Ele só é carregado se você selecionar “Permitir análise”. Quando ativado, pode usar cookies primários, incluindo <code>_ga</code>, e coletar informações de uso, dispositivo, navegador e localização aproximada para medir a audiência. Você pode mudar sua escolha em “Preferências de análise”, no rodapé. Recusar essa opção não afeta o acesso aos artigos nem ao formulário de contato.</p>
    </section>
    <section><h2>Prestadores de serviço e transferências</h2>
      <p>O GitHub Pages hospeda o site, o Supabase recebe as mensagens de contato e o Google fornece a análise de audiência quando ativada. Esses prestadores podem tratar dados fora do Brasil, inclusive em operações de serviço e suporte. Os locais e as salvaguardas legais aplicáveis às transferências deste site ainda não foram confirmados. Os links para sites externos estão sujeitos aos avisos desses próprios sites.</p>
    </section>
    <section><h2>Retenção e segurança</h2>
      <p>As mensagens de contato são conservadas para atendimento e acompanhamento. Um prazo fixo de retenção e um cronograma de exclusão ainda não foram publicados. A exclusão de um registro do banco de dados pode não remover imediatamente cópias mantidas nos backups dos prestadores. Os registros da hospedagem e os dados de análise seguem práticas e configurações dos prestadores que ainda não foram confirmadas para este site. Seu navegador conserva as preferências de tema e análise até que você as altere ou limpe seu armazenamento. O banco de dados de contato está configurado para aceitar envios públicos sem conceder acesso público de leitura, atualização ou exclusão. Essa é uma proteção técnica limitada, não uma garantia de segurança.</p>
    </section>
    <section><h2>Seus direitos</h2>
      <p>Nos termos da Lei Geral de Proteção de Dados (LGPD) brasileira, você pode solicitar confirmação do tratamento, acesso, correção e, quando aplicável, anonimização, bloqueio, eliminação, portabilidade, informações sobre compartilhamento ou oposição. Também pode perguntar sobre as consequências de não fornecer consentimento, retirar o consentimento para a análise opcional e apresentar petição à autoridade brasileira de proteção de dados. Algumas solicitações estão sujeitas a condições legais ou obrigações de retenção.</p>
      <p>Use o <Link href="/contact">formulário de contato</Link> com “Solicitação de privacidade” como assunto. Inclua informações suficientes para identificar a mensagem ou solicitação pertinente, mas não envie documentos de identidade, a menos que sejam solicitados por um canal adequado. Podemos precisar verificar se a solicitação diz respeito aos seus dados.</p>
    </section>
    <section><h2>Atualizações</h2>
      <p>Alterações deste aviso serão publicadas aqui com uma nova data de vigência. Mudanças relevantes nos serviços ou nas práticas de tratamento de dados devem ser refletidas antes de entrarem em vigor.</p>
    </section>
  </InstitutionalPage>;
}
