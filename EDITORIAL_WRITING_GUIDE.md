# Guia de escrita editorial do TechChain

## Propósito e uso

Escrever jornalismo técnico de engenharia para profissionais experientes. A referência de legibilidade é a cobertura orientada à prática do InfoQ, sem reproduzir sua identidade, fórmulas ou textos. O TechChain mantém voz própria, profundidade técnica, fontes verificáveis e independência editorial.

Leia este guia com o [Editorial Standards](EDITORIAL_STANDARDS.md). As regras de evidência, atribuição, integridade, método e correção prevalecem sobre qualquer escolha de estilo. A forma de cada texto deve servir à pergunta que ele responde; as orientações abaixo não são um sumário obrigatório.

## Comece pela pergunta do leitor

Antes de redigir, registre para si: qual pergunta o texto responde, para quem ela importa, que fatos ou mecanismos precisam ser explicados e o que ainda é incerto. Em uma análise arquitetural, explicite alternativas e critérios de decisão. Em um perfil ou relato histórico, mostre a sequência, o contexto e as consequências sem forçar uma escolha arquitetural. Defina o alcance da conclusão. Uma experiência de uma equipe não vira regra universal; um exemplo hipotético não vira caso real.

## Títulos e abertura

- O título promete uma questão, consequência ou escolha concreta e usa os termos que o leitor reconhece. Evite títulos genéricos, sensacionalismo e promessas que o corpo não demonstra.
- Abra com uma situação, falha, restrição ou decisão específica. Mostre cedo por que ela importa e qual resposta o artigo pode oferecer. Não gaste vários parágrafos definindo conceitos conhecidos antes de chegar ao problema.
- Se o cenário for hipotético, diga isso na primeira menção. Se houver resultado observado, identifique sua origem e alcance.
- Use `abstract` e `excerpt` compatíveis com o texto e com os metadados do site; eles devem orientar o leitor sem alegar resultado inexistente.

## Construa uma narrativa verificável

- Organize a explicação por perguntas ou mecanismos que alteram a decisão. Uma sequência útil pode ser contexto, mecanismo, limites, alternativas e decisão, mas mude a ordem quando o assunto pedir.
- Cada seção deve acrescentar informação: o que acontece, por que acontece, em que condições importa e o que fazer com isso. Evite repetir a tese em cada subtítulo.
- Subtítulos devem indicar a consequência ou a pergunta respondida. Prefira “O filtro reduz o recall” a “Fundamentação teórica”. Use quantos forem necessários para permitir leitura por partes.
- Separe fato documentado, inferência de engenharia, hipótese e opinião. Dê a condição sob a qual uma afirmação é válida. Declare versões e ambiente quando o comportamento depender deles.
- Apresente contraexemplos e limites perto da afirmação correspondente, sem deslocá-los para uma seção final genérica.

## Clareza, parágrafos e termos

- Use frases diretas, verbos concretos e a menor quantidade de termos necessária. Explique jargões na primeira ocorrência quando seu significado não for seguro para o público do artigo.
- Dê a cada parágrafo uma ideia principal. Separe mecanismo, consequência e ressalva quando juntos tornarem a leitura densa. Misture parágrafos curtos e médios; não imponha um limite mecânico de palavras.
- Remova repetições, nominalizações e expressões acadêmicas que não acrescentem precisão. Preserve termos técnicos quando substituí-los tornaria a explicação menos exata.
- Evite frases promocionais como “revolucionário” ou “solução definitiva”. Qualifique comparações com carga, contexto, versão e critério.

## Exemplos e código

- Use um exemplo quando ele revelar comportamento, falha ou decisão que uma descrição abstrata esconderia. Identifique se é ilustrativo, hipotético ou observado.
- Mostre apenas o código necessário ao mecanismo discutido. Informe linguagem, versões e pressupostos relevantes; use nomes legíveis e explique o trecho depois do bloco.
- Código apresentado como executável deve ter pré-requisitos, entradas e comportamento verificáveis. Pseudocódigo ou esquema parcial deve ser rotulado como tal. Não invente saídas, tempos ou resultados.
- Quando houver riscos importantes, inclua o caso de falha ou a condição de contorno do exemplo. Um trecho que funciona no caminho feliz não prova comportamento em concorrência ou falhas.

## Links e evidências no fluxo

- Vincule a fonte à afirmação específica: por exemplo, o nome de uma função pode levar à documentação da função e uma comparação de desempenho à pesquisa ou medição original.
- Prefira documentação oficial, RFCs, especificações e pesquisas originais; registre a versão usada quando necessário. Fontes secundárias podem contextualizar, mas não devem sustentar sozinhas uma afirmação verificável em fonte primária.
- Use texto de link descritivo. Evite links soltos, “clique aqui” e citações numéricas. Nenhum formato de artigo termina com bibliografia acadêmica ou seção artificial de fontes.
- Não elimine fonte relevante para melhorar a fluidez. Se muitos links interrompem o parágrafo, redistribua as afirmações ou explique a evidência em outra frase. Em estudos experimentais, vincule datasets, código, pesquisas e condições de reprodução junto à explicação correspondente.

## Compare arquiteturas por suas consequências

- Defina os requisitos que importam: consistência, latência, disponibilidade, custo operacional, segurança, capacidade de recuperação ou qualidade do resultado, conforme o caso.
- Compare alternativas sob a mesma carga e critérios. Diga o que cada uma simplifica, qual custo introduz e qual falha passa a ser responsabilidade da equipe.
- Evite limites universais de escala sem dados. Mostre sinais observáveis e um modo de testá-los. Diferencie ganho de isolamento, ganho de desempenho e mudança na semântica de consistência.
- Uma tabela curta ajuda quando há várias alternativas; não a use se esconder condições, ressalvas ou evidência.

## Feche com uma consequência clara

A conclusão deve responder à pergunta de abertura. Em uma análise de escolha, diga em que condições cada caminho faz sentido, o que medir e que riscos permanecem. Em uma história técnica, mostre o que a sequência de fatos permite compreender hoje, sem inventar uma recomendação. Não use uma frase genérica sobre “avaliar o contexto” sem nomear critérios quando houver uma decisão. Não introduza uma alegação nova sem suporte no encerramento.

## Ajuste pelo formato

### Análises arquiteturais

Declare forças em conflito, opções reais, limites de consistência e falha, impacto operacional e sinais que justificam mudança. Se houver proposta de migração, explique o novo contrato entre sistemas e a reversibilidade da decisão.

### Artigos técnicos

Explique o mecanismo que produz o comportamento, onde ele falha e como se observa o problema. Use exemplos pequenos e fontes junto às afirmações. Profundidade vem da explicação causal, não de uma seção de teoria obrigatória.

### Tutoriais

Declare objetivo, pré-requisitos, versões e estado inicial. Dê passos verificáveis, resultados esperados e recuperação para erros prováveis. Separe comandos que o leitor deve executar de saídas ilustrativas. Encerre mostrando quando a técnica é adequada e quando não é.

### Estudos experimentais

Mantenha pergunta, hipótese, baseline, método, ambiente, versões, dados, repetições, incerteza, resultados e ameaças à validade auditáveis. Gráficos e números devem ser rastreáveis aos artefatos. Vincule dados, código, experimentos e trabalhos anteriores no ponto em que sustentam o argumento, sem bibliografia final. A escrita pode ser direta sem omitir método.

### Perspectivas de engenharia

Declare a tese e seus pressupostos. Separe julgamento de evidência, considere a melhor objeção e diga em que situação a posição deixaria de ser útil. Evite transformar preferência pessoal ou experiência localizada em fato geral.

## Revisão final

Confirme que título, abertura e conclusão tratam da mesma pergunta; que cada afirmação importante tem evidência proporcional; que exemplos estão corretamente rotulados; que links abrem o documento e a versão pretendidos; que ressalvas técnicas sobreviveram à edição; e que metadados, Markdown e termos estão consistentes com o site.
