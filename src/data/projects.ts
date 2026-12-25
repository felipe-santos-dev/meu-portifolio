import type { Project } from '@/types';

/* -------------------------------------------------------------------------
   PROJETOS
   Para adicionar um projeto: copie um objeto inteiro, troque o "id" e
   preencha os campos. A ordem do array é a ordem exibida na página.
   Projeto com "draft: true" fica guardado aqui, mas não aparece no site:
   é o lugar de quem ainda tem texto "EDITAR:" ou não tem repositório público.
------------------------------------------------------------------------- */

const allProjects: Project[] = [
  {
    id: 'papertwin',
    name: 'PaperTwin',
    summary:
      'Gêmeo digital web de uma máquina de papel: mude uma variável do processo e veja o efeito percorrer a máquina até o papel na enroladeira.',
    problem:
      'Numa máquina de papel, o efeito de um ajuste aparece com atraso e várias seções adiante. Uma tela só com valores não mostra essa propagação.',
    solution:
      'Um simulador que roda no navegador, com malhas de controle, cena 3D navegável, alarmes e telas de manutenção ligados ao mesmo modelo da máquina.',
    status: 'em-desenvolvimento',
    categories: ['Node.js', 'Front-end', 'IIoT', 'Automação'],
    tech: ['TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'React', 'Three.js', 'Vitest', 'Playwright', 'GitHub Actions'],
    visual: 'navegador',
    image: `${import.meta.env.BASE_URL}papertwin.jpg`,
    imageAlt: 'Tela do PaperTwin com a máquina de papel em 3D, dividida por seções',
    links: {
      code: 'https://github.com/felipe-santos-dev/PaperTwin',
      // Abre direto na cena 3D, que não depende da API estar no ar.
      demo: 'https://felipe-santos-dev.github.io/PaperTwin/#maquina',
    },
    caseStudy: {
      overview:
        'Simulador e gêmeo digital de uma máquina de papel, em monorepo com o domínio compartilhado entre a API e a interface. Todos os dados são simulados: o projeto não se conecta a nenhuma máquina e o modelo ainda não foi validado contra uma máquina real.',
      context:
        'Projeto pessoal de estudo e portfólio, que parte da minha vivência com manutenção na indústria de papel.',
      problem:
        'Uma mudança de processo não aparece na hora: ela percorre a máquina com o atraso de cada seção, e as malhas de controle reagem no caminho. É difícil enxergar isso olhando valores isolados.',
      objective:
        'Mostrar como uma mudança se propaga até o papel na enroladeira, com o atraso de cada seção, a reação das malhas de controle e o tempo fora de especificação.',
      solution:
        'Um modelo de relações de primeira ordem com tempo morto (FOPDT) que roda no navegador, com malhas PI de gramatura e umidade final. Uma API em Node.js com PostgreSQL mantém a simulação contínua e a operação.',
      features: [
        'Cenários com várias mudanças, cada uma no seu instante',
        'Modo objetivo: escolha um alvo e veja onde mexer, quanto e com que efeito colateral',
        'Cena 3D navegável, gerada a partir do modelo da máquina',
        'Alarmes, tendências e passagem de turno',
        'Severidade de vibração dos mancais pela ISO 20816-3, com projeção da tendência',
        'Histórico com relato por exceção e compressão por porta oscilante',
      ],
      flow: ['Setpoints e perturbações', 'Modelo FOPDT', 'Malhas PI', 'API e PostgreSQL', 'Interface 3D'],
      role: 'Projeto individual: definição do problema, conhecimento do processo, decisões de arquitetura e revisão de cada fase do desenvolvimento.',
      decisions: [
        {
          title: 'Regras do domínio em um pacote compartilhado',
          detail:
            'O modelo da máquina, o catálogo de variáveis e os motores de cálculo ficam em um só lugar e valem igual na API e na interface.',
        },
        {
          title: 'Simulação no próprio navegador',
          detail:
            'Sessenta minutos simulados levam cerca de 3 ms, então a tela acompanha o controle deslizante sem depender da API.',
        },
        {
          title: 'Todo valor declara a origem',
          detail:
            'Cada número do processo informa se veio de pesquisa, norma ou suposição, e um teste impede que uma medida entre sem origem.',
        },
      ],
      challenges: [
        {
          challenge: 'O servidor da API pode dormir e interromper a simulação contínua.',
          solution:
            'A simulação usa grade de tempo absoluta e estado gravado. Ao acordar, a API calcula o período perdido, até quatro horas.',
        },
        {
          challenge: 'O site precisa funcionar para quem abre o link mesmo sem a API no ar.',
          solution:
            'No build, a própria API gera respostas gravadas. Se ela não responder em quatro segundos, a interface usa esses arquivos.',
        },
      ],
      results: [
        'Demonstração pública que funciona sem servidor',
        'Mais de 1.200 testes automatizados entre domínio, API e interface',
        'Interface verificada em quatro larguras de tela',
      ],
      learnings: [],
      nextSteps: [],
    },
  },

  {
    id: 'elevos',
    name: 'ElevOS',
    summary:
      'Apoio ao diagnóstico de falhas em elevadores antigos, sem sensores: doze perguntas apontam a causa mais provável antes de o técnico sair.',
    problem:
      'Elevador antigo não tem sensor conectado. O que chega à central é um relato em texto livre, e o técnico vai até o prédio só para descobrir o que levar.',
    solution:
      'Um questionário de sim, não ou não sei alimenta um motor de pesos, que calcula a confiança de cada causa e sugere as peças.',
    status: 'concluido',
    categories: ['Front-end', 'Python', 'Acadêmico'],
    tech: ['React', 'Vite', 'JavaScript', 'Python', 'Tailwind CSS', 'GitHub Actions'],
    visual: 'formulario',
    image: `${import.meta.env.BASE_URL}elevos.jpg`,
    imageAlt: 'Tela do ElevOS no perfil da central, com indicadores e chamados recentes',
    links: {
      code: 'https://github.com/felipe-santos-dev/ElevOS',
      demo: 'https://felipe-santos-dev.github.io/ElevOS/',
    },
    caseStudy: {
      overview:
        'Sistema criado pelo grupo GLYFFS no Challenge OTIS da FIAP. A versão publicada é o front-end completo, com dados de exemplo.',
      context:
        'Trabalho em grupo do segundo semestre de Engenharia de Software, com a OTIS como empresa parceira do desafio.',
      problem:
        'Sem sensor, quem avisa que algo deu errado é o síndico, com as palavras dele. O técnico vai ao prédio para descobrir o problema, volta para buscar a peça, e o elevador fica parado mais tempo.',
      objective:
        'Trocar o texto livre por respostas comparáveis e indicar a causa mais provável e as peças antes da visita.',
      solution:
        'Um motor determinístico cruza 12 perguntas com 6 falhas possíveis, com pesos de 0 a 3. Não usa inteligência artificial nem estatística: qualquer resultado pode ser refeito no papel.',
      features: [
        'Fluxos separados para síndico, central e técnico',
        'Questionário que encerra antes quando uma causa atinge 80% de confiança',
        'Explicação de quais respostas pesaram no diagnóstico',
        'Ranking de risco dos elevadores, com filtros',
        'Telas do técnico pensadas para o celular',
      ],
      flow: ['Questionário', 'Matriz de pesos', 'Confiança por causa', 'Peças sugeridas', 'Retorno do técnico'],
      role: 'Projeto em grupo. Criei o protótipo da aplicação.',
      decisions: [
        {
          title: 'Regra determinística em vez de IA',
          detail:
            'A conta é soma e subtração de pesos definidos pela equipe. Dá para explicar cada diagnóstico e conferir o resultado à mão.',
        },
        {
          title: 'O "não" também conta',
          detail:
            'Negar um sintoma subtrai pontos das falhas que dependiam dele, o que permite eliminar hipóteses.',
        },
        {
          title: 'O sistema pode dizer que não sabe',
          detail:
            'Abaixo de 40% de confiança, o resultado é classificado como incerto e a sugestão é levar o kit completo. Um palpite com cara de certeza manda o técnico com a peça errada.',
        },
      ],
      challenges: [
        {
          challenge: 'O GitHub Pages serve só arquivos estáticos e não executa o motor em Python.',
          solution:
            'A mesma conta foi reproduzida em JavaScript para rodar nas telas e conferida número a número com a referência em Python.',
        },
      ],
      results: [
        'Aplicação publicada e navegável pelos três perfis',
        'Motor em Python e em JavaScript com os mesmos resultados',
      ],
      learnings: [],
      nextSteps: [],
    },
  },

  {
    id: 'vagaradar',
    name: 'VagaRadar',
    summary:
      'Agente em Node.js que coleta, pontua e envia oportunidades de estágio e vagas júnior por notificação.',
    problem:
      'Acompanhar vagas em vários portais consome tempo, os anúncios expiram rápido e as boas oportunidades passam despercebidas.',
    solution:
      'Uma rotina automatizada que busca vagas em várias fontes, filtra por critérios definidos, pontua a aderência ao perfil e entrega o resultado pronto no celular.',
    status: 'concluido',
    categories: ['Node.js', 'Automação'],
    tech: ['Node.js', 'JavaScript', 'GitHub Actions', 'Git', 'JSON', 'API Telegram'],
    visual: 'terminal',
    draft: true,
    links: { code: 'INSERIR_LINK_DO_REPOSITORIO', demo: 'INSERIR_LINK_DA_DEMONSTRACAO' },
    caseStudy: {
      overview:
        'Agente autônomo de busca de vagas escrito em Node.js, executado por agendamento no GitHub Actions e sem dependências externas de runtime.',
      context:
        'Projeto pessoal criado durante a própria busca por estágio em desenvolvimento, quando a rotina manual de abrir vários sites por dia começou a competir com o tempo de estudo.',
      problem:
        'As vagas ficam espalhadas em portais diferentes, com formatos e filtros distintos. Links diretos para anúncios quebram em poucos dias, o que torna qualquer lista estática inútil rapidamente.',
      objective:
        'Reduzir o trabalho manual a zero: a busca deveria rodar sozinha, todo dia, e me avisar apenas do que faz sentido para o meu perfil.',
      solution:
        'O agente consulta várias fontes, normaliza os dados em um formato único, aplica regras de filtro e pontuação por palavras-chave, senioridade e localidade, remove o que já foi visto em execuções anteriores e envia o resumo por mensagem.',
      features: [
        'Coleta em múltiplas fontes com normalização dos dados em um modelo único',
        'Pontuação de aderência ao perfil por palavras-chave, senioridade e região',
        'Histórico em arquivo para não repetir vagas já enviadas',
        'Execução agendada por cron no GitHub Actions, sem servidor próprio',
        'Notificação com as vagas do dia já ordenadas por pontuação',
        'Tratamento de falha por fonte: se uma quebra, as demais continuam',
      ],
      flow: ['Agendamento (cron)', 'Coleta nas fontes', 'Normalização e filtro', 'Pontuação', 'Histórico', 'Notificação'],
      role: 'Projeto individual: definição do problema, arquitetura, implementação, regras de pontuação, configuração do pipeline e manutenção.',
      decisions: [
        {
          title: 'Node.js sem dependências externas',
          detail:
            'Optei por usar apenas a biblioteca padrão. Menos superfície para quebrar, instalação instantânea no runner e nada de atualizações de pacotes travando a execução agendada.',
        },
        {
          title: 'GitHub Actions no lugar de um servidor',
          detail:
            'O agente roda por minutos e apenas uma vez ao dia. Um cron no Actions cobre o caso de uso sem custo de infraestrutura e mantém o log de cada execução versionado.',
        },
        {
          title: 'Estado em arquivo, não em banco',
          detail:
            'O volume de dados é pequeno e o único estado necessário é "o que já foi enviado". Um arquivo JSON versionado resolve e mantém o projeto simples de clonar e rodar.',
        },
      ],
      challenges: [
        {
          challenge: 'Fontes com estruturas diferentes e instáveis, que mudavam o formato de resposta.',
          solution:
            'Isolei cada fonte em um módulo próprio com uma função de saída padronizada. Uma fonte com problema é registrada no log e ignorada naquela execução, sem derrubar o restante.',
        },
        {
          challenge: 'Excesso de resultados irrelevantes nas primeiras versões.',
          solution:
            'Substituí o filtro binário por um sistema de pontuação com pesos ajustáveis, o que permitiu calibrar os critérios sem reescrever a lógica de busca.',
        },
        {
          challenge: 'Vagas repetidas a cada execução.',
          solution:
            'Criei uma chave de identidade por vaga (fonte, empresa e título normalizados) e passei a comparar com o histórico antes de notificar.',
        },
      ],
      results: [
        'A busca diária passou a ser automática, sem intervenção manual',
        'As vagas chegam filtradas e ordenadas, o que encurta a triagem',
        'O projeto virou minha referência prática de automação com Node.js',
      ],
      learnings: [
        'Modularizar por fonte torna o sistema tolerante a falhas parciais',
        'Regras de negócio configuráveis envelhecem melhor do que condições fixas no código',
        'Automação só entrega valor se for confiável quando ninguém está olhando',
      ],
      nextSteps: [
        'Painel web para consultar o histórico e ajustar os pesos pela interface',
        'Persistência em banco relacional para análises por período',
        'Reescrita dos coletores em TypeScript, com testes automatizados',
      ],
    },
  },

  {
    id: 'api-spring-boot',
    name: 'API REST com Java e Spring Boot',
    summary:
      'API REST em camadas com Java e Spring Boot: validação, tratamento de exceções, persistência e documentação.',
    problem:
      'EDITAR: descreva em uma ou duas frases o problema que a API resolve (ex.: controlar ordens de manutenção de equipamentos).',
    solution:
      'EDITAR: descreva a solução construída e o que a API entrega para quem a consome.',
    status: 'em-desenvolvimento',
    categories: ['Java', 'Spring Boot'],
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'Bean Validation', 'PostgreSQL', 'Swagger/OpenAPI', 'JUnit', 'Maven'],
    visual: 'navegador',
    draft: true,
    links: { code: 'INSERIR_LINK_DO_REPOSITORIO', demo: 'INSERIR_LINK_DA_DEMONSTRACAO' },
    caseStudy: {
      overview:
        'API REST desenvolvida em Java com Spring Boot para praticar orientação a objetos, separação em camadas e as regras que sustentam uma aplicação de back-end em produção.',
      context:
        'EDITAR: conte em que contexto o projeto nasceu (disciplina da FIAP, estudo próprio, necessidade observada no trabalho).',
      problem:
        'EDITAR: qual processo era manual, disperso ou sem controle antes da API.',
      objective:
        'EDITAR: qual resultado a API precisa entregar e para quem.',
      solution:
        'Aplicação organizada em controller, service, repository e model, com DTOs na fronteira da API, validação declarativa das entradas e respostas de erro padronizadas.',
      features: [
        'Operações REST completas sobre o recurso principal (criar, listar, buscar, atualizar e remover)',
        'Validação das requisições com Bean Validation e mensagens de erro claras',
        'Tratamento centralizado de exceções com resposta em formato consistente',
        'Persistência com Spring Data JPA e banco relacional',
        'Documentação interativa dos endpoints com Swagger/OpenAPI',
        'Testes automatizados das regras de negócio',
      ],
      flow: ['Cliente HTTP', 'Controller', 'Service (regras)', 'Repository', 'Banco de dados'],
      role: 'EDITAR: descreva o que você fez. Se foi em equipe, informe quais camadas ou funcionalidades ficaram sob sua responsabilidade.',
      decisions: [
        {
          title: 'Separação em camadas',
          detail:
            'Controller cuida apenas do protocolo HTTP, service concentra as regras de negócio e repository isola o acesso a dados. Isso mantém as regras testáveis sem subir a aplicação inteira.',
        },
        {
          title: 'DTOs na fronteira da API',
          detail:
            'As entidades do banco não são expostas diretamente. Os DTOs definem o contrato público e evitam que uma mudança no modelo quebre quem consome a API.',
        },
        {
          title: 'Tratamento de erros centralizado',
          detail:
            'Um handler global converte exceções em respostas padronizadas, com o código HTTP correto e uma mensagem que ajuda quem está integrando.',
        },
      ],
      challenges: [
        {
          challenge: 'EDITAR: qual foi a maior dificuldade técnica do projeto.',
          solution: 'EDITAR: como você investigou e resolveu.',
        },
        {
          challenge: 'Mapear os relacionamentos entre entidades sem gerar consultas desnecessárias.',
          solution:
            'Revisei os tipos de carregamento das associações e ajustei as consultas para trazer só o que cada endpoint precisa.',
        },
      ],
      results: ['EDITAR: descreva o que ficou funcionando, sem inventar números.'],
      learnings: [
        'Camadas bem definidas facilitam localizar erros e escrever testes',
        'Validar na entrada evita regra de negócio defendendo dado inválido lá na frente',
        'Documentação da API faz parte da entrega, não é etapa extra',
      ],
      nextSteps: [
        'Autenticação e autorização com Spring Security',
        'Containerização com Docker e publicação em nuvem',
        'Pipeline de CI executando os testes a cada commit',
      ],
    },
  },

  {
    id: 'esteira-separadora',
    name: 'Esteira separadora automatizada',
    summary:
      'Projeto de formação técnica no SENAI: esteira com separação automática por sensores, comandada por CLP e monitorada em interface web.',
    problem:
      'Separação manual de peças na linha é lenta, cansativa e sem registro do que passou pelo processo.',
    solution:
      'Uma esteira instrumentada em que o CLP executa a lógica de separação e um gateway ESP32 publica o status do processo em uma interface web acessível pelo navegador.',
    status: 'concluido',
    categories: ['Automação', 'IIoT', 'Acadêmico', 'Front-end'],
    tech: ['CLP Siemens S7-1500', 'TIA Portal', 'IHM', 'ESP32', 'Sensores', 'JavaScript', 'HTML', 'CSS'],
    visual: 'fluxo-industrial',
    links: {},
    caseStudy: {
      overview:
        'Sistema de separação automatizada desenvolvido durante a formação técnica no SENAI, integrando automação industrial e uma camada de software para visualização do processo.',
      context:
        'Projeto de conclusão do curso no SENAI, com bancada montada pela equipe: acionamentos, sensoriamento, programação do CLP, IHM e uma interface web de acompanhamento.',
      problem:
        'Além de automatizar a separação, o desafio era tornar o processo visível fora do painel: quem não está na frente da IHM não enxerga o que está acontecendo na linha.',
      objective:
        'Demonstrar, de ponta a ponta, a integração entre o mundo físico e o software: do sensor que detecta a peça até a tela que mostra o estado do processo.',
      solution:
        'O CLP concentra a lógica de intertravamento e comando dos atuadores, garantindo a operação segura. O ESP32 atua como gateway, lê o estado do processo e o disponibiliza para uma interface web em JavaScript que atualiza os indicadores em tempo próximo do real.',
      features: [
        'Detecção e classificação das peças por sensores na esteira',
        'Lógica de separação e intertravamentos programada no CLP',
        'Operação local pela IHM, com comandos e sinalização de estado',
        'Gateway ESP32 publicando o estado do processo para a rede',
        'Interface web com status dos sensores, contagem e situação da esteira',
        'Sinalização de falha e parada segura',
      ],
      flow: ['Sensor', 'CLP S7-1500', 'ESP32 (gateway)', 'Interface web', 'Usuário'],
      role: 'Atuei na montagem elétrica da bancada, na programação da lógica no TIA Portal, na integração do ESP32 com o processo e na construção da interface web de monitoramento.',
      decisions: [
        {
          title: 'Controle no CLP, visualização no software',
          detail:
            'Nenhuma decisão de segurança depende da rede ou da interface web. O CLP mantém o controle mesmo se o gateway ou a página caírem. A camada de software apenas observa.',
        },
        {
          title: 'ESP32 como gateway de dados',
          detail:
            'Em vez de expor o CLP diretamente, o ESP32 faz a ponte entre o processo e a rede, o que separa o domínio industrial do domínio de TI.',
        },
        {
          title: 'Interface web leve, sem framework',
          detail:
            'HTML, CSS e JavaScript puros: a página precisava abrir rápido em qualquer navegador da bancada, sem etapa de build nem servidor dedicado.',
        },
      ],
      challenges: [
        {
          challenge: 'Sincronizar o estado exibido na web com o estado real do processo.',
          solution:
            'Padronizei o conjunto de sinais publicados pelo gateway e passei a tratar a interface como visualização de um estado único, sem lógica duplicada no navegador.',
        },
        {
          challenge: 'Ruído e leituras instáveis nos sensores durante os testes.',
          solution:
            'Revisei a instalação e o posicionamento do sensoriamento e apliquei filtragem de sinal na lógica do CLP antes de considerar a peça detectada.',
        },
        {
          challenge: 'Comunicação intermitente entre o gateway e a interface.',
          solution:
            'Adicionei tratamento de perda de conexão na página, com indicação explícita de "sem comunicação" em vez de exibir um dado velho como se fosse atual.',
        },
      ],
      results: [
        'Bancada funcionando com separação automática e operação pela IHM',
        'Processo visível em navegador, fora do painel de comando',
        'Base prática do meu interesse em integração IT/OT e IIoT',
      ],
      learnings: [
        'Dado antigo apresentado como atual é pior do que dado ausente',
        'Automação e software resolvem camadas diferentes do mesmo problema',
        'Integrar sistemas exige combinar um contrato de dados antes de escrever código',
      ],
      nextSteps: [
        'Registrar o histórico do processo em banco de dados',
        'Expor os dados por uma API REST em vez de leitura direta',
        'Painel com indicadores de produção e de falhas por período',
      ],
    },
  },

  {
    id: 'apr-digital',
    name: 'APR Digital',
    summary:
      'Sistema para preencher, organizar e consultar Análises Preliminares de Risco, substituindo o formulário em papel.',
    problem:
      'A APR em papel se perde, fica ilegível, é preenchida às pressas e não permite consultar o histórico de riscos de uma atividade.',
    solution:
      'Um formulário digital guiado, com riscos e medidas de controle sugeridos por tipo de atividade e registro consultável das análises já realizadas.',
    status: 'prototipo',
    categories: ['Front-end', 'Java', 'Spring Boot'],
    tech: ['HTML', 'CSS', 'JavaScript', 'Java', 'Spring Boot', 'PostgreSQL'],
    visual: 'formulario',
    draft: true,
    links: { code: 'INSERIR_LINK_DO_REPOSITORIO', demo: 'INSERIR_LINK_DA_DEMONSTRACAO' },
    caseStudy: {
      overview:
        'Protótipo de sistema para Análise Preliminar de Risco, nascido de uma rotina que acompanho na prática: toda atividade de manutenção começa por uma APR.',
      context:
        'No trabalho em campo, a APR é preenchida em papel antes de cada atividade. O documento cumpre a função no momento, mas some depois e não vira informação aproveitável.',
      problem:
        'Formulários manuscritos são difíceis de padronizar e de recuperar. Não dá para saber quais riscos aparecem com mais frequência em determinado tipo de serviço nem se as medidas de controle se repetem.',
      objective:
        'Digitalizar o preenchimento sem torná-lo mais lento do que o papel, e transformar o histórico das análises em algo consultável.',
      solution:
        'Interface de preenchimento por etapas (atividade, riscos, medidas de controle, responsáveis), com sugestões por tipo de serviço, validação dos campos obrigatórios e armazenamento das análises para consulta posterior.',
      features: [
        'Formulário guiado por etapas, pensado para uso em celular',
        'Sugestão de riscos e medidas de controle conforme o tipo de atividade',
        'Validação dos campos obrigatórios antes de concluir a análise',
        'Consulta das APRs anteriores por atividade e período',
        'EDITAR: liste aqui as funcionalidades que você já implementou de fato',
      ],
      flow: ['Seleção da atividade', 'Identificação dos riscos', 'Medidas de controle', 'Responsáveis', 'Registro consultável'],
      role: 'EDITAR: descreva o que já está construído e o que ainda é planejamento. Deixe claro o estágio atual do protótipo.',
      decisions: [
        {
          title: 'Interface pensada para o celular',
          detail:
            'A APR é preenchida em campo, antes da atividade. Se a tela não funcionar bem no celular, o sistema não é usado e o papel volta.',
        },
        {
          title: 'Front-end primeiro, back-end depois',
          detail:
            'Comecei validando o fluxo de preenchimento com HTML, CSS e JavaScript. A API em Java e Spring Boot entra quando o formato dos dados estiver estável.',
        },
        {
          title: 'Sugestões em vez de campos livres',
          detail:
            'Riscos padronizados por tipo de atividade tornam o preenchimento mais rápido e os dados comparáveis entre análises.',
        },
      ],
      challenges: [
        {
          challenge: 'Equilibrar padronização e liberdade: nenhuma lista cobre todos os riscos de campo.',
          solution:
            'Mantive as sugestões como ponto de partida, sempre com a opção de acrescentar itens próprios à análise.',
        },
        {
          challenge: 'EDITAR: descreva outro desafio real enfrentado no desenvolvimento.',
          solution: 'EDITAR: como você resolveu.',
        },
      ],
      results: ['EDITAR: descreva o estágio atual do protótipo e o que já é possível fazer com ele.'],
      learnings: [
        'Conhecer a rotina de quem usa o sistema muda o desenho da interface',
        'Prototipar o fluxo antes da API evita retrabalho na modelagem dos dados',
        'Segurança do trabalho é domínio com regras próprias: o software precisa respeitá-las',
      ],
      nextSteps: [
        'API REST em Java e Spring Boot com persistência em PostgreSQL',
        'Exportação da APR preenchida em PDF',
        'Autenticação por usuário e assinatura dos responsáveis',
      ],
    },
  },

  {
    id: 'bolao-da-copa',
    name: 'Bolão da Copa',
    summary:
      'Aplicação web para registrar palpites de jogos, apurar acertos e exibir a classificação dos participantes.',
    problem:
      'Bolão organizado em planilha ou grupo de mensagens gera divergência de pontuação e trabalho manual de apuração a cada rodada.',
    solution:
      'Uma interface que centraliza os palpites, aplica as regras de pontuação automaticamente e atualiza a classificação a cada resultado lançado.',
    status: 'concluido',
    categories: ['Front-end', 'Acadêmico'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    visual: 'tabela',
    draft: true,
    links: { code: 'INSERIR_LINK_DO_REPOSITORIO', demo: 'INSERIR_LINK_DA_DEMONSTRACAO' },
    caseStudy: {
      overview:
        'Projeto de lógica de programação e manipulação de dados no navegador, com foco em regras de pontuação e em uma interface responsiva.',
      context:
        'Projeto de estudo criado para praticar estruturas de dados em JavaScript e a construção de uma interface que muda conforme o estado da aplicação.',
      problem:
        'A apuração manual de um bolão é repetitiva e sujeita a erro: cada palpite precisa ser comparado com o resultado e a classificação refeita a cada rodada.',
      objective:
        'Automatizar a apuração e deixar a classificação sempre coerente com os resultados lançados.',
      solution:
        'Os palpites e resultados são mantidos em estruturas de dados no navegador. As regras de pontuação (placar exato, acerto do vencedor, erro) são aplicadas em uma função pura e a classificação é recalculada e reordenada a cada atualização.',
      features: [
        'Cadastro de participantes e registro de palpites por jogo',
        'Regras de pontuação aplicadas automaticamente a cada resultado',
        'Classificação recalculada e ordenada em tempo real',
        'Layout responsivo para consulta no celular',
      ],
      flow: ['Palpites', 'Resultado do jogo', 'Cálculo da pontuação', 'Classificação'],
      role: 'Projeto individual: modelagem dos dados, regras de pontuação, interface e responsividade.',
      decisions: [
        {
          title: 'Cálculo separado da interface',
          detail:
            'A pontuação é calculada por funções independentes do DOM. A tela apenas exibe o resultado, o que facilitou testar as regras isoladamente.',
        },
        {
          title: 'Sem framework',
          detail:
            'O objetivo era exercitar JavaScript puro: manipulação de arrays, ordenação e atualização da interface a partir do estado.',
        },
      ],
      challenges: [
        {
          challenge: 'Empates na classificação geravam ordem inconsistente entre atualizações.',
          solution:
            'Defini critérios de desempate explícitos na função de ordenação, tornando o resultado estável e previsível.',
        },
        {
          challenge: 'Interface travava com muitas atualizações seguidas.',
          solution:
            'Passei a recalcular o estado uma única vez e atualizar a tabela em uma só operação, em vez de alterar a interface a cada item.',
        },
      ],
      results: [
        'Apuração automática, sem conferência manual de palpites',
        'Classificação consistente a cada resultado lançado',
      ],
      learnings: [
        'Separar cálculo de exibição simplifica manutenção e teste',
        'Ordenação exige critérios de desempate definidos, senão o resultado varia',
      ],
      nextSteps: [
        'Persistência dos dados em back-end, para uso por vários participantes',
        'Importação automática da tabela de jogos',
      ],
    },
  },
];

/** O que aparece na página: só o que está pronto para ser visto. */
export const projects = allProjects.filter((project) => !project.draft);

/** Categorias exibidas nos filtros, na ordem desejada. Só aparecem as que têm projeto. */
export const categoryOrder = [
  'Java',
  'Spring Boot',
  'Node.js',
  'Python',
  'Front-end',
  'Automação',
  'IIoT',
  'Acadêmico',
] as const;

export const statusLabel: Record<Project['status'], string> = {
  concluido: 'Concluído',
  'em-desenvolvimento': 'Em desenvolvimento',
  prototipo: 'Protótipo',
};
