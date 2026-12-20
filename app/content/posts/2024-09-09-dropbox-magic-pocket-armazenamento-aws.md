---
title: "Como o Dropbox construiu o Magic Pocket para tirar seus arquivos da AWS"
date: "2024-09-09"
abstract: "O relato de 2016 do Dropbox sobre o Magic Pocket descreveu mais do que uma mudança para discos próprios. A empresa criou um sistema de armazenamento para blocos imutáveis de arquivos e fez uma migração gigantesca depender de verificações contínuas."
excerpt: "O Dropbox transferiu a maior parte do conteúdo dos arquivos dos usuários do Amazon S3 para o Magic Pocket. Sua arquitetura e migração mostram por que ter o próprio armazenamento significava assumir a responsabilidade pela distribuição, pelo reparo e pela comprovação da integridade dos dados."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

Em março de 2016, o Dropbox anunciou que já armazenava e servia mais de 90% dos dados dos usuários em infraestrutura própria. A marca havia sido alcançada em outubro de 2015. O [relato do projeto Magic Pocket](https://dropbox.tech/infrastructure/magic-pocket-infrastructure) descreve uma migração de centenas de petabytes de conteúdo antes guardado no Amazon S3. O Dropbox havia usado o S3 para crescer; com mais de 500 petabytes de dados de usuários em 2016, passou a ter escala para construir armazenamento ajustado à sua carga.

A mudança não foi apenas trocar a fatura de nuvem pela compra de discos. O Dropbox precisou assumir a distribuição, o reparo e a verificação contínua dos dados. A pergunta que torna o caso interessante é como migrar uma quantidade tão grande de arquivos sem transferir o risco para quem os acessa.

## O que podia sair do S3 sem mover o produto inteiro

Antes do Magic Pocket, o Dropbox já operava servidores web e metadados de usuários e arquivos em seus data centers. O S3 guardava o **conteúdo** dos arquivos. Esse limite permitiu substituir a camada de blocos sem migrar ao mesmo tempo todos os serviços da aplicação. Os metadados ainda descreviam quais blocos compunham cada arquivo; a nova camada precisava entregar esses blocos com a mesma confiabilidade esperada pelo restante do produto.

Segundo a [descrição técnica do Magic Pocket](https://dropbox.tech/infrastructure/inside-the-magic-pocket), arquivos recém-enviados tendiam a ser lidos logo depois, por exemplo para sincronização com outros dispositivos. Dados antigos eram acessados com menor frequência, mas continuavam precisando de resposta rápida. O sistema mantinha uploads recentes com alta replicação e cache; depois, podia usar codificação de apagamento para armazenar dados antigos com maior densidade. Economizar espaço em relação à replicação integral custava codificação, reconstrução e reparo mais complexos.

Os arquivos eram divididos em blocos criptografados e imutáveis de até quatro megabytes. As alterações do arquivo ficavam em outro sistema, o FileJournal; o Magic Pocket guardava o conteúdo dos blocos. Na maioria dos casos, o identificador de um bloco era seu hash SHA-256. Para não posicionar cada bloco pequeno individualmente, o sistema os reunia em *buckets* de cerca de um gigabyte. Um volume contendo buckets podia ser movido ou reparado como unidade. A escala do armazenamento ficou mais administrável, ao preço de uma camada de metadados que precisava permanecer correta.

## Índices e reparos passaram a ser responsabilidade do Dropbox

O frontend recebia leituras e gravações. Um Block Index associava o hash do bloco a uma célula e a um bucket; uma Replication Table relacionava volumes aos dispositivos que os guardavam. O Dropbox usou MySQL particionado para o índice principal e também MySQL para a tabela menor. A equipe já tinha experiência operando essa tecnologia em escala. O caso mostra uma escolha compatível com suas capacidades, não uma regra de que MySQL seja o índice certo para qualquer armazenamento de objetos.

Na gravação, o frontend verificava se o bloco já existia, escolhia um volume aberto e o enviava aos dispositivos pertinentes. Eles persistiam os dados antes de confirmar. Só então o bloco era incluído no índice. Falhas podiam levar a outro volume, enquanto processos posteriores limpavam gravações parciais. Na leitura, o índice localizava uma cópia; quando necessário, o bloco protegido por codificação de apagamento era reconstruído a partir de outros dispositivos.

O Dropbox guardava cada bloco em pelo menos duas zonas dos Estados Unidos, com redundância dentro de cada uma. A cópia entre zonas era assíncrona e, segundo a empresa, normalmente chegava à zona remota em até um segundo após o upload local. Esse intervalo exigia proteção local suficiente enquanto a segunda zona ainda não tinha o dado. Um coordenador chamado Master acompanhava nós e planejava reparos para distribuir a carga de reconstrução. O desenho favorecia coordenação controlada e ferramentas operacionais familiares à equipe.

## A migração precisava ser comprovada continuamente

O projeto começou a ganhar escala em 2013. Em agosto de 2014, o Dropbox iniciou uma implantação ainda não exposta a usuários, com dados espelhados entre localidades. Em fevereiro de 2015, alguns arquivos passaram a ser armazenados e servidos exclusivamente pela infraestrutura própria. A taxa máxima de transferência relatada superou meio terabit por segundo. A empresa afirmou ter ultrapassado a meta de servir 90% dos dados internamente em outubro de 2015, sem grande interrupção nem perda de dados nessa migração. Um [documento financeiro posterior](https://dropbox.gcs-web.com/node/6241/html) informa que a duplicação temporária dos dados entre infraestrutura própria e de terceiros só terminou no quarto trimestre de 2016. Servir internamente a maior parte do conteúdo e encerrar a fase de cópias duplas foram marcos diferentes.

Copiar bytes, por si só, não prova que um arquivo continuará recuperável. Um erro pode estar no índice, no dispositivo, em outra zona ou no registro que relaciona arquivos a blocos. O [relato do Dropbox sobre verificação](https://dropbox.tech/infrastructure/pocket-watch) descreve inspeções complementares: leitura de discos com conferência de checksums, comparação do Block Index com os dispositivos e uma varredura dos registros de arquivos para confirmar os blocos nas zonas corretas. A última verificação é importante porque comparar o armazenamento apenas com seu próprio índice não encontra um bloco que o índice esqueceu.

A empresa também relatou um teste externo do ponto de vista do usuário: selecionar 1% dos blocos recém-gravados e tentar recuperá-los em intervalos que iam de um minuto a um mês. Antes de remover definitivamente um volume, preservava temporariamente a cópia antiga para inspeção. Segundo o Dropbox, mais da metade do trabalho de discos e bancos no Magic Pocket vinha da verificação interna. Essa sobrecarga não era desperdício acidental; era parte do custo de assumir a garantia antes comprada como serviço.

## O resultado econômico exige contexto

No documento financeiro, o Dropbox informou que, de 2015 para 2016, a despesa com seu fornecedor terceirizado de data center caiu US$ 92,5 milhões, enquanto depreciação, instalações e suporte da infraestrutura própria aumentaram US$ 53 milhões. A redução líquida informada dos custos de infraestrutura foi de US$ 39,5 milhões. A margem bruta passou de 33% para 54%, com crescimento de 40% da receita. São números da empresa inteira, não um experimento controlado entre o Magic Pocket e uma implementação equivalente no S3.

O mesmo documento agrupa a migração com outras ações de otimização, incluindo a gestão do espaço usado por contas Basic inativas. A fase de armazenamento duplicado também elevou custos temporariamente. Assim, os registros sustentam que a infraestrutura personalizada **junto de outras otimizações** reduziu os custos informados naquela escala. Não isolam uma economia atribuível somente ao Magic Pocket nem revelam um ponto de equilíbrio aplicável a outra empresa.

Também não houve abandono completo da AWS. O anúncio de 2016 mencionava uso futuro da Amazon onde fizesse sentido, inclusive armazenamento planejado na Alemanha para clientes empresariais europeus. Um [relato de engenharia posterior](https://dropbox.tech/infrastructure/abstracting-cloud-storage-backends-with-object-store) confirma que o S3 continuou servindo outras necessidades internas. A decisão se concentrava no grande volume de conteúdo dos arquivos dos usuários.

O caso mostra quando possuir uma camada de infraestrutura pode fazer sentido: há uma carga grande, relativamente conhecida, e capacidade de engenharia para operar hardware, rede, índices, reparos e verificações independentes. O Dropbox não apenas deslocou dados de uma conta para discos próprios. Construiu meios de demonstrar que cada bloco continuaria localizável e legível após a mudança — e passou a responder diretamente quando isso não acontecesse.
