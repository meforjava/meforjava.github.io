---
title: "Manter software de código aberto é uma responsabilidade de engenharia"
date: "2024-03-16"
updated: "2026-11-24"
excerpt: "Ter acesso ao código-fonte não garante que uma dependência seja mantida ou confiável. O backdoor do xz, divulgado após a publicação original deste artigo, mostra por que as equipes precisam examinar os artefatos de lançamento, quem controla o projeto, como chegam as atualizações e o custo de reagir quando algo dá errado."
category: "engineering"
author: "Tech Chain Editorial"
image: "https://cdn.pixabay.com/photo/2022/10/09/15/41/chess-7509509_1280.jpg"
draft: false
---

*Atualização posterior: o backdoor do xz foi divulgado em 29 de março de 2024, após a publicação original deste artigo em 16 de março de 2024.*

Em março de 2024, as versões 5.6.0 e 5.6.1 do xz/liblzma levaram um backdoor ao processo de distribuição de uma biblioteca amplamente usada. O [aviso da Red Hat](https://access.redhat.com/security/cve/cve-2024-3094) descreve como um objeto malicioso, escondido em um arquivo de teste, era extraído durante o build e alterava o resultado. Um engenheiro podia examinar o repositório e ainda assim precisava saber qual artefato havia sido gerado e implantado. Código-fonte, pacote de lançamento e binário em execução não são a mesma evidência.

O episódio do xz obriga a equipe a olhar além do repositório. Ao usar um projeto externo, ela precisa saber que versão e artefato estão em produção, acompanhar alertas, testar atualizações e ter um caminho de migração. Poder inspecionar o código ajuda quando alguém efetivamente examina a versão usada pelo serviço.

## Uma dependência inclui seu processo de lançamento

Uma equipe costuma avaliar uma biblioteca lendo seu repositório e experimentando sua API. A exposição em produção depende de mais fatores: qual versão o build resolve, quais pacotes transitivos ela traz, quem pode publicar versões e se o artefato distribuído corresponde ao código revisado. O caso do xz tornou concreta a fronteira entre código e artefato. Uma alteração maliciosa no processo de lançamento pode afetar usuários downstream mesmo sem mudanças no código da aplicação. O [relato do incidente pela OpenSSF](https://openssf.org/blog/2024/03/30/xz-backdoor-cve-2024-3094/) documenta o comprometimento da cadeia de suprimentos; a lição operacional é rastrear o artefato exato implantado, não apenas o nome do projeto de origem.

Um lockfile ou uma versão fixada torna o build mais reproduzível, mas também mantém a equipe em uma versão vulnerável até que ela a atualize. Alertas automáticos de dependências ajudam a identificar avisos de segurança publicados; não conseguem detectar um backdoor desconhecido. As [orientações do GitHub sobre dependências](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependency-review) explicam como a revisão de mudanças no lockfile e de avisos pode encontrar problemas conhecidos antes de um merge. A decisão de engenharia é estabelecer um caminho controlado para atualizações: saber o que está em execução, avaliar as mudanças propostas, testá-las com a aplicação e manter a capacidade de implantar uma correção rapidamente.

## O histórico do projeto informa, mas não certifica

Uma contagem alta de commits não certifica segurança; um componente maduro pode mudar pouco por bons motivos. Examine como os mantenedores respondem a relatos de segurança, publicam versões e revisam mudanças sensíveis. Veja também se testam os ambientes de seus usuários. O rigor precisa acompanhar o risco: um parser que recebe entradas não confiáveis merece mais atenção do que uma ferramenta de formatação usada apenas no build, ainda que tenham a mesma popularidade.

Avaliações automatizadas podem tornar essa revisão reproduzível. O [OpenSSF Scorecard](https://openssf.org/projects/scorecard/) verifica práticas do repositório e aponta sinais de risco. A pontuação é um ponto de partida para investigar, não uma certificação de que uma versão é inofensiva ou de que os mantenedores responderão a uma questão urgente. A equipe deve registrar por que aceita uma dependência de alto impacto, quem responde por ela internamente e quais sinais de alerta exigiriam uma revisão. Sem um responsável, um alerta pode ficar visível sem que ninguém se encarregue de agir.

## O custo aparece quando algo muda

Quando um projeto de origem lança uma correção de segurança, a equipe que o utiliza precisa determinar se a versão implantada foi afetada, preparar e testar a atualização e colocá-la em produção. Uma correção pode quebrar uma API ou alterar comportamentos, especialmente quando o serviço depende de detalhes não documentados. Se o projeto for abandonado, as opções ficam mais caras: manter um patch privado, encontrar um fork com suporte, substituir a dependência ou reduzir a funcionalidade que a exige. A resposta adequada depende do alcance do problema e da capacidade de engenharia disponível, não do simples fato de o código-fonte ser público.

O suporte comercial pode oferecer um compromisso de resposta ou pacotes testados, mas o escopo do contrato importa. Ele talvez não cubra uma extensão específica, um modo de implantação ou o código de integração da própria organização. Da mesma forma, criar um fork dá controle, mas traz a obrigação de incorporar futuras correções de segurança e manter o build. A liberdade aparente de modificar o código só ajuda se alguém puder sustentar esse fork ao longo do tempo. A análise da licença faz parte da mesma decisão, pois obrigações de redistribuição e modificação podem afetar a entrega do produto; é preciso verificar a licença relevante e o modelo de distribuição, em vez de tirar conclusões da expressão “código aberto”.

## O risco da dependência define a revisão necessária

Para uma dependência crítica, mapeie onde ela é usada, registre a versão exata resolvida e teste o caminho para atualizá-la ou substituí-la. Analise as práticas de lançamento e manutenção antes de torná-la indispensável. Defina em quanto tempo uma atualização de segurança precisa chegar à produção, qual equipe a aprovará e o que o serviço poderá fazer se a dependência ficar indisponível ou deixar de ser mantida. São decisões proporcionais: uma ferramenta interna de baixo risco não precisa passar pela mesma revisão que uma biblioteca que processa entradas controladas por clientes em um serviço público.

Uma dependência essencial precisa de um responsável depois da instalação. Essa pessoa ou equipe deve saber qual artefato está em produção, avaliar alertas e conhecer o tempo necessário para corrigir, substituir ou isolar o componente. Sem essa capacidade, a liberdade de inspecionar e adaptar o código pouco ajuda quando surge uma falha.
