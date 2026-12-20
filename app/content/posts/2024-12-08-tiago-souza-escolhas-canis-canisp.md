---
title: "Tiago Souza explica as escolhas por trás do CANIS e do CANISP"
date: "2024-12-08"
updated: "2026-12-20"
excerpt: "O criador do CANIS conta por que começou o projeto, escolheu Java e desenvolveu um protocolo para integrar sistemas que trocam arquivos criptografados."
category: "security"
type: "profile"
profile_format: "interview"
professional_name: "Tiago Souza"
professional_headline: "Criador do projeto CANIS, voltado ao gerenciamento de chaves para a troca de arquivos criptografados."
author: "Tech Chain Editorial"
draft: false
---

<!-- Registro editorial: o PDF em new-article é a entrevista original; Tiago autorizou a publicação; a equipe editorial do Tech Chain editou a entrevista em 2024-12-08 e responde pela assinatura. A adaptação para o site foi feita em 2026-12-20. -->

Tiago Souza começou a desenvolver o [CANIS](https://github.com/metiago/canis) depois de pesquisar como proteger arquivos compartilhados entre aplicações. Seu trabalho passou da criptografia dos arquivos à organização das operações de chaves e da comunicação entre os sistemas. O [artigo anterior do Tech Chain sobre o projeto](/posts/2023-12-20-canis-desafio-de-proteger-arquivos-entre-sistemas-distribuídos) examina o funcionamento documentado e seus limites operacionais. Nesta entrevista, Souza relata as motivações e escolhas que orientaram o desenvolvimento.

Esta entrevista foi editada pela equipe editorial do Tech Chain em 8 de dezembro de 2024. As respostas foram condensadas para leitura e descrevem a experiência e a avaliação de Tiago Souza sobre o projeto; relatos de adoção por terceiros não foram verificados de forma independente.

## O problema que deu origem ao projeto

**Tech Chain Editorial: Como surgiu a ideia de desenvolver o CANIS e qual problema tecnológico você buscava solucionar?**

**Tiago Souza:** A história do CANIS começou em 2017, quando iniciei uma pesquisa independente motivada pelos inúmeros casos de vazamento de dados que vinham acontecendo, principalmente envolvendo informações bancárias.

Naquele período, eu já possuía experiência como desenvolvedor de software em bancos e instituições financeiras, o que me permitiu identificar de perto os desafios enfrentados por essas organizações na proteção de informações sensíveis.

Em 2018, a preocupação com a proteção de dados ganhou ainda mais relevância, com a [entrada em aplicação do GDPR](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=celex:32016R0679) na Europa e a [sanção da Lei Geral de Proteção de Dados, a LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), no Brasil. Foi nesse contexto que minha pesquisa evoluiu para o desenvolvimento da primeira versão do CANIS, voltada ao gerenciamento de chaves criptográficas e à proteção de arquivos compartilhados entre sistemas distribuídos.

**Tech Chain Editorial: Quais foram os principais desafios técnicos durante o desenvolvimento?**

**Tiago Souza:** Quando comecei a pesquisa, em 2017, um dos principais desafios era encontrar materiais e referências sobre segurança da informação voltados ao problema que eu pretendia solucionar. Identifiquei ferramentas e estudos relacionados à criptografia, mas percebia que ainda existiam desafios na aplicação dessas tecnologias aos ambientes corporativos.

Escolhi desenvolver o CANIS em Java por ser uma tecnologia consolidada no setor financeiro, amplamente utilizada por bancos e sistemas de pagamento, além de possuir um ecossistema maduro de recursos de segurança. O grande desafio foi transformar o conhecimento adquirido durante a pesquisa em uma solução de software que pudesse atender às necessidades reais das empresas.

## Por que criar o CANISP?

**Tech Chain Editorial: O CANIS possui um protocolo de comunicação denominado CANISP. Como surgiu essa necessidade?**

**Tiago Souza:** Durante o desenvolvimento do CANIS, identifiquei que não bastava pensar apenas na criptografia dos arquivos. Também era necessário estabelecer uma maneira organizada de realizar a comunicação entre os sistemas envolvidos.

O CANISP surgiu dessa necessidade. A proposta foi definir regras de comunicação que permitissem aos sistemas interagir com a solução de maneira padronizada, considerando os processos relacionados ao gerenciamento de chaves criptográficas. O protocolo é uma parte importante do projeto porque contribui para a organização e a integração dos diferentes componentes da solução.

A [especificação do CANISP](https://github.com/metiago/canis/blob/master/docs/canisp-protocol.md) descreve os comandos e formatos documentados do protocolo. A resposta de Souza explica sua motivação; a especificação permite examinar seu comportamento técnico.

**Tech Chain Editorial: Quais são, na sua avaliação, os diferenciais técnicos do CANIS?**

**Tiago Souza:** Um dos principais diferenciais do CANIS está em sua proposta de gerenciamento de chaves criptográficas voltada à troca de arquivos criptografados entre sistemas distribuídos.

O projeto não foi pensado apenas como uma ferramenta isolada de criptografia, mas como uma solução que pudesse fazer parte de um ambiente no qual diferentes sistemas precisam compartilhar informações de maneira segura. Além disso, o desenvolvimento de um protocolo próprio de comunicação faz parte da arquitetura proposta pelo projeto.

Essa é a avaliação do criador sobre o foco do CANIS; ela não estabelece uma comparação medida com outras soluções.

## Experiência profissional e uso do projeto

**Tech Chain Editorial: De que maneira sua experiência profissional contribuiu para as decisões de arquitetura e segurança?**

**Tiago Souza:** Minha experiência no setor financeiro foi fundamental para a criação do CANIS. Trabalhar com sistemas bancários e financeiros me permitiu compreender os desafios enfrentados por organizações que lidam diariamente com grandes volumes de informações sensíveis.

Essa experiência foi importante tanto para identificar o problema quanto para orientar as decisões tecnológicas durante o desenvolvimento. Sempre procurei aproximar a pesquisa da realidade das empresas, considerando não apenas a segurança, mas também a integração entre sistemas e a aplicação da solução em ambientes corporativos.

**Tech Chain Editorial: Como o CANIS pode contribuir para organizações que compartilham informações entre sistemas?**

**Tiago Souza:** Muitas empresas possuem diferentes sistemas que precisam trocar informações constantemente. Quando esse processo não conta com mecanismos adequados de proteção, pode representar um risco para a organização e seus clientes.

O CANIS foi desenvolvido com a proposta de contribuir para a segurança desse processo, auxiliando no gerenciamento de chaves criptográficas utilizadas na troca de arquivos criptografados. Sua aplicação pode ser especialmente relevante em instituições financeiras, empresas de tecnologia e organizações que trabalham com informações sensíveis.

## Código aberto e próximos passos

**Tech Chain Editorial: Por que você decidiu disponibilizar o projeto como código aberto?**

**Tiago Souza:** A primeira versão do CANIS, desenvolvida em 2018, foi disponibilizada como código aberto com o objetivo de compartilhar o conhecimento adquirido durante a pesquisa e permitir que outros profissionais e empresas tivessem acesso à solução.

A disponibilização do código-fonte possibilitou que algumas empresas utilizassem o software em seus ambientes, levando o projeto além de sua proposta inicial de pesquisa. Posteriormente, com a evolução do software e o desenvolvimento de sua segunda versão, iniciei, em 2020, o processo de registro junto ao Instituto Nacional da Propriedade Industrial (INPI).

**Tech Chain Editorial: Quais são suas perspectivas para a evolução do CANIS?**

**Tiago Souza:** Desde que iniciei a pesquisa, em 2017, o cenário tecnológico passou por grandes transformações. A expansão da computação em nuvem, da inteligência artificial e da integração entre plataformas trouxe novos desafios relacionados à proteção de dados.

Acredito que a segurança da informação precisa fazer parte das decisões de arquitetura desde o início do desenvolvimento de qualquer sistema, e não ser tratada apenas como uma preocupação posterior. Em relação ao CANIS, minha perspectiva é acompanhar essas transformações e continuar estudando possibilidades de evolução da solução diante das novas necessidades do mercado.

*Atualização em 20 de dezembro de 2026: a entrevista original foi adaptada para o formato do site. As respostas foram condensadas, foram acrescentados links para a legislação e a documentação do projeto, e o relato de adoção passou a ser identificado como não verificado de forma independente.*
