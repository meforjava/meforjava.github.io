---
title: "Yahoo, WannaCry e NotPetya: três falhas que ampliaram a agenda de segurança"
date: "2022-09-21"
excerpt: "Um vazamento medido em bilhões de contas, um worm que interrompeu o atendimento médico e uma campanha destrutiva que cruzou fronteiras expuseram três falhas diferentes de segurança: escopo incerto, resiliência não testada e confiança que espalhou um ataque."
category: "security"
author: "Tech Chain Editorial"
draft: false
---

Em maio de 2017, o WannaCry interrompeu o trabalho de organizações do sistema público de saúde inglês. A [auditoria do National Audit Office](https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/) registrou que pelo menos 34% das instituições do NHS na Inglaterra sofreram interrupções: algumas foram infectadas, outras desligaram sistemas por precaução. Consultas e cirurgias foram canceladas, mesmo sem evidência, segundo o NHS Digital, de roubo de dados de pacientes. O dano estava no atendimento que deixou de acontecer.

O WannaCry foi apenas uma das crises que expuseram limites das práticas de segurança na década de 2010. O Yahoo demorou a estabelecer o alcance de um vazamento; o NHS não conseguiu verificar a aplicação de uma correção crítica em sua rede de organizações; o NotPetya usou canais e credenciais confiáveis para se espalhar. Os mecanismos eram diferentes. Em comum, mostraram que proteger dados, manter serviços e explicar um incidente exigem controles que funcionem além de uma política escrita.

## Yahoo: o alcance do vazamento continuou mudando

O roubo de dados de contas do Yahoo ocorreu em agosto de 2013. Em dezembro de 2016, a empresa estimava que mais de um bilhão de contas haviam sido afetadas. Após nova investigação, a [comunicação de outubro de 2017](https://www.sec.gov/Archives/edgar/data/732712/000073271217000003/a2017_10x3xoathxexhibitx991.htm) ampliou o escopo para aproximadamente **três bilhões de contas existentes em 2013**. Isso não significava três bilhões de pessoas distintas nem um segundo roubo de dois bilhões de contas. Era uma revisão da estimativa do mesmo incidente.

Segundo o Yahoo, os dados roubados não incluíam senhas em texto puro, informações de cartões de pagamento ou dados bancários. A empresa exigiu trocas de senha e invalidou perguntas e respostas de segurança não criptografadas. Ainda assim, a diferença entre as estimativas inicial e final importa: a resposta precisa identificar repositórios, caminhos de acesso, contas e períodos afetados, e atualizar a comunicação quando as evidências mudam. Nem sempre é possível saber quais registros individuais foram lidos.

O custo empresarial também precisa ser descrito com cuidado. Em fevereiro de 2017, Verizon e Yahoo [reduziram em US$ 350 milhões o preço negociado da aquisição](https://www.sec.gov/Archives/edgar/data/732712/000119312517049434/d331353dex991.htm) após a divulgação dos vazamentos de **2013 e 2014**, que eram incidentes separados. A redução não mede o custo exclusivo do roubo de 2013. Em 2018, a [SEC anunciou um acordo de US$ 35 milhões com a Altaba, antiga Yahoo](https://www.sec.gov/newsroom/press-releases/2018-71), por falhas na divulgação do vazamento de **2014** aos investidores. A Altaba não admitiu nem negou as conclusões. A falha de governança apontada pela SEC não deve ser atribuída ao incidente de 2013.

Para a engenharia, a questão é como o conhecimento técnico chega a quem precisa decidir sobre revogação de credenciais, comunicação e obrigações legais. O número divulgado no início da investigação é provisório; um processo de resposta deve suportar correções sem esconder a incerteza inicial.

## WannaCry: a correção existia, a garantia de aplicação não

A Microsoft havia publicado o [boletim MS17-010](https://learn.microsoft.com/en-us/security-updates/Securitybulletins/2017/ms17-010) em 14 de março de 2017, quase dois meses antes da onda de maio. A falha mais grave permitia execução remota de código por mensagens SMBv1 preparadas. O NHS Digital enviou alertas às organizações locais em março e abril. Segundo a auditoria, o departamento de saúde não tinha antes do ataque um mecanismo formal para confirmar se as entidades haviam seguido as orientações ou se estavam preparadas.

O impacto não se limita às máquinas infectadas. Instituições também desligaram sistemas por precaução; milhares de consultas e cirurgias foram canceladas. O NHS tinha um plano nacional, mas não o havia ensaiado localmente, e algumas organizações não podiam depender do e-mail durante a resposta. Um pesquisador ativou um mecanismo de interrupção que limitou novos bloqueios de dispositivos. Nada disso prova que todas as vítimas falharam da mesma maneira. Mostra que distribuir um aviso de atualização não equivale a saber quais máquinas foram corrigidas nem a manter o atendimento quando a TI para.

Sistemas clínicos antigos podem tornar uma atualização urgente difícil de testar. Por isso, a resposta envolve inventário de ativos, confirmação da instalação, isolamento quando a correção atrasa e ensaios de continuidade. O ponto mais forte da auditoria é a falta de verificação das ações locais: em uma rede de organizações, uma orientação central sem confirmação é um controle incompleto.

## NotPetya: a confiança virou meio de propagação

Em junho de 2017, o NotPetya chegou inicialmente por atualizações do aplicativo ucraniano M.E.Doc, segundo a [análise técnica da Microsoft](https://www.microsoft.com/en-us/security/blog/2018/02/05/overview-of-petya-a-rapid-cyberattack/). Dentro das organizações, podia explorar sistemas SMB sem correção e reutilizar credenciais para se mover. Nos ambientes examinados pela Microsoft, a falsificação de identidade com credenciais contribuiu mais para a disseminação do que a exploração do SMB. A tela exigia resgate, mas a análise não encontrou o mecanismo de chaves individuais necessário para a recuperação comum após pagamento. A campanha era destrutiva, apesar da aparência de ransomware.

Corrigir MS17-010 reduzia uma rota de propagação, mas não impedia uma atualização comprometida nem o uso de credenciais válidas. Canais de atualização e sessões administrativas são valiosos justamente por serem confiáveis. Quando essa confiança é capturada, a defesa precisa limitar privilégios, segmentar sistemas, avaliar fornecedores e testar a recuperação mesmo quando administração, backups e documentação estão indisponíveis. A Microsoft relatou vítimas que perderam acesso a ferramentas de backup e instruções de recuperação.

A atribuição política é uma evidência de outra natureza. O [governo do Reino Unido atribuiu a campanha às forças armadas russas](https://www.gov.uk/government/news/foreign-office-minister-condemns-russia-for-notpetya-attacks) e disse que ela atingiu empresas fora da Ucrânia. Em 2020, o [Departamento de Justiça dos Estados Unidos acusou seis oficiais da inteligência militar russa](https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and) por envolvimento no NotPetya e em outras operações. São acusações, não condenações. A análise técnica descreve como o malware se moveu; a atribuição governamental identifica quem as autoridades consideraram responsável.

O [Reino Unido também atribuiu publicamente o WannaCry](https://www.gov.uk/government/news/foreign-office-minister-condemns-north-korean-actor-for-wannacry-attacks) ao grupo Lazarus, ligado à Coreia do Norte, com avaliação de alta probabilidade. Esse contexto pode orientar respostas diplomáticas e jurídicas. Não substitui a correção de máquinas, a continuidade de serviços ou a recuperação de dados.

Três incidentes conhecidos não demonstram que todas as organizações passaram a operar melhor. Eles deixam perguntas práticas que continuam úteis: é possível determinar e comunicar o alcance de um vazamento? Confirmar que uma correção chegou aos sistemas expostos? Conter um atacante que usa uma atualização ou identidade confiável? E restaurar o serviço quando os sistemas usuais de resposta falham? A segurança melhora quando essas respostas podem ser demonstradas, não apenas prometidas.
