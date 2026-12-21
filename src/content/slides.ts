import type { Chapter, Slide } from './types';

export const chapters: Chapter[] = [
  {
    "id": "c01",
    "number": "01",
    "title": "O que foi feito"
  },
  {
    "id": "c02",
    "number": "02",
    "title": "Resultados dos canais"
  },
  {
    "id": "c03",
    "number": "03",
    "title": "Ações já previstas"
  },
  {
    "id": "c04",
    "number": "04",
    "title": "Novas propostas e decisões"
  }
];

export const publicLinks = {
  "juridico": "https://sengeba.org.br/juridico/",
  "site": "https://sengeba.org.br/",
  "zeentech": "https://sengeba.org.br/assembleia-geral-zeentech/",
  "canal": "https://www.youtube.com/@SengeBahia",
  "mulheres": "https://www.youtube.com/watch?v=1Ng4oi8f260",
  "carregadores": "https://www.youtube.com/watch?v=dDdmr30u5uI",
  "politecnica": "https://www.youtube.com/watch?v=81Qvbe-hGuw",
  "janeiro": "https://www.youtube.com/watch?v=D1iIegwoBfs",
  "fevereiro": "https://www.youtube.com/watch?v=rxpyT4oejhQ",
  "rubens": "https://www.youtube.com/watch?v=1a46NgmUb8s",
  "quemSomos": "https://sengeba.org.br/quem-somos/",
  "beneficios": "https://sengeba.org.br/beneficios/",
  "instagram": "https://www.instagram.com/sengeba/"
};

export const slides: Slide[] = [
  {
    "id": "s01-a-voz-da-engenharia",
    "n": 1,
    "chapter": "c01",
    "kicker": "Balanço da comunicação",
    "title": "A voz da engenharia na Bahia",
    "blocks": [
      {
        "key": "periodo",
        "kind": "lede",
        "text": "Junho de 2024 a dezembro de 2026 e propostas para 2027"
      },
      {
        "key": "autoria",
        "kind": "nota",
        "label": "Look Assessoria",
        "text": "18 dez 2026"
      }
    ],
    "links": [],
    "status": [
      "contexto"
    ],
    "layout": "capa",
    "tone": "escuro",
    "image": {
      "src": "./ilustracoes/capa-elevador.jpg",
      "alt": "Ilustração do Elevador Lacerda, em Salvador, diante de um círculo vermelho",
      "side": "right",
      "width": 56.25
    },
    "template": 1
  },
  {
    "id": "linha-do-tempo",
    "title": "Três anos de comunicação",
    "kicker": "Balanço de 2024 a 2026",
    "blocks": [
      {
        "key": "ano24",
        "kind": "item",
        "label": "2024",
        "text": "De junho a dezembro, o sindicato publicou 192 conteúdos no Instagram e realizou oito transmissões ao vivo."
      },
      {
        "key": "ano25",
        "kind": "item",
        "label": "2025",
        "text": "A Look preparou convites, divulgou encontros da categoria e organizou materiais para os eventos."
      },
      {
        "key": "ano26",
        "kind": "item",
        "label": "2026",
        "text": "A série de depoimentos, o vídeo de aniversário e a atualização do perfil no Google deram visibilidade ao sindicato."
      }
    ],
    "tone": "claro",
    "status": [
      "entregue"
    ],
    "layout": "diagrama",
    "links": [],
    "template": 0,
    "source": "Relatório Anual 2024 e Portal Look",
    "n": 2,
    "chapter": "c01"
  },
  {
    "id": "s03-rotina-das-publicacoes",
    "n": 3,
    "chapter": "c01",
    "kicker": "Produção",
    "sub": "Junho a dezembro de 2024",
    "title": "A rotina por trás das publicações",
    "blocks": [
      {
        "key": "pedidos",
        "kind": "destaque",
        "value": "114",
        "label": "pedidos pelo WhatsApp",
        "text": "A Look recebeu, entre outros pedidos, 51 solicitações de cards, 25 de vídeos e 12 de edição de vídeo."
      },
      {
        "key": "publicacoes",
        "kind": "destaque",
        "value": "192",
        "label": "publicações no Instagram",
        "text": "O SENGE-BA publicou vídeos do Minuto da Engenharia, homenagens e chamadas para eventos."
      }
    ],
    "source": "Relatório Anual 2024, páginas 4, 13 e 14",
    "links": [],
    "status": [
      "entregue",
      "dado"
    ],
    "layout": "numeros",
    "tone": "claro",
    "template": 3
  },
  {
    "id": "s04-comunicacao-nos-encontros",
    "n": 4,
    "chapter": "c01",
    "kicker": "Relacionamento",
    "sub": "2025",
    "title": "Encontros com a categoria",
    "blocks": [
      {
        "key": "encontros",
        "kind": "paragrafo",
        "status": "entregue",
        "text": "A Feijoada de Yemanjá reuniu associados. Em outro encontro, pré-candidatos ouviram as pautas da categoria."
      },
      {
        "key": "look",
        "kind": "paragrafo",
        "status": "entregue",
        "text": "A Look preparou os convites, divulgou a programação da FEN e organizou um kit de materiais para os eventos."
      }
    ],
    "source": "Portal Look, ações de 2025",
    "links": [],
    "status": [
      "entregue"
    ],
    "layout": "tipografica",
    "tone": "escuro",
    "image": {
      "src": "./ilustracoes/encontros.jpg",
      "alt": "Ilustração de uma plateia com mãos levantadas diante de um círculo vermelho",
      "side": "left",
      "width": 48.75
    },
    "template": 4
  },
  {
    "id": "s05-quem-conta-a-historia",
    "n": 5,
    "chapter": "c01",
    "kicker": "Comunicação institucional",
    "sub": "2026",
    "title": "A comunicação institucional em 2026",
    "blocks": [
      {
        "key": "associados",
        "kind": "item",
        "label": "Associados",
        "status": "entregue",
        "text": "Os associados contaram suas experiências em uma série de depoimentos. Em setembro, o vídeo de aniversário recuperou a memória da entidade."
      },
      {
        "key": "google",
        "kind": "item",
        "label": "Busca no Google",
        "status": "entregue",
        "text": "A Look atualizou o perfil do SENGE-BA para quem procura o sindicato pelo nome."
      },
      {
        "key": "aviso",
        "kind": "item",
        "label": "Assembleia",
        "text": "O site publicou a [convocação da Zeentech](https://sengeba.org.br/assembleia-geral-zeentech/) em 14/11 para a assembleia remota de 19/11."
      },
      {
        "key": "pautas",
        "kind": "item",
        "label": "Pautas de fim de ano",
        "text": "O planejamento incluiu Mais Engenharia, valorização salarial, assessoria jurídica e convênios."
      }
    ],
    "source": "Portal Look, ações e calendário editorial de 2026",
    "links": [
      {
        "label": "Convocação",
        "href": "https://sengeba.org.br/assembleia-geral-zeentech/"
      }
    ],
    "status": [
      "entregue"
    ],
    "layout": "tipografica",
    "tone": "claro",
    "template": 0
  },
  {
    "id": "s06-entrada-do-site",
    "n": 6,
    "chapter": "c01",
    "kicker": "Site",
    "sub": "[sengeba.org.br](https://sengeba.org.br/)",
    "title": "Os serviços ganharam espaço na página inicial",
    "question": "O que mudou na entrada do site?",
    "blocks": [
      {
        "key": "antes",
        "kind": "item",
        "label": "Diagnóstico de 2024",
        "text": "As notícias ocupavam o maior destaque. Era difícil localizar os serviços do sindicato."
      },
      {
        "key": "depois",
        "kind": "item",
        "label": "Depois da atualização",
        "status": "entregue",
        "text": "A página reúne a Área do Associado, filiação, cursos e [assessoria jurídica](https://sengeba.org.br/juridico/), além da agenda, redes sociais e newsletter."
      }
    ],
    "source": "Planejamento de comunicação e site do SENGE-BA",
    "links": [
      {
        "label": "sengeba.org.br",
        "href": "https://sengeba.org.br/"
      },
      {
        "label": "seção Jurídico",
        "href": "https://sengeba.org.br/juridico/"
      }
    ],
    "status": [
      "entregue"
    ],
    "layout": "comparacao",
    "tone": "claro",
    "image": {
      "src": "./ilustracoes/site.jpg",
      "alt": "Ilustração de uma mão digitando em um notebook diante de um círculo vermelho",
      "side": "right",
      "width": 46.875
    },
    "template": 6
  },
  {
    "id": "s08-entregue-e-em-pauta",
    "n": 7,
    "chapter": "c01",
    "kicker": "Plano de ações",
    "sub": "13 de novembro de 2026",
    "title": "Entregas e ações em andamento",
    "blocks": [
      {
        "key": "concluidas",
        "kind": "item",
        "value": "8",
        "label": "Concluídas",
        "status": "entregue",
        "text": "Convites, encontro com pré-candidatos, Feijoada de Yemanjá, divulgação da FEN, kit de eventos, perfil no Google, depoimentos e vídeo de aniversário."
      },
      {
        "key": "andamento",
        "kind": "item",
        "value": "2",
        "label": "Em andamento",
        "status": "em-andamento",
        "text": "Grupo de associados e programa de atendimento jurídico."
      }
    ],
    "source": "Portal Look, painel de ações do SENGE-BA",
    "links": [],
    "status": [
      "entregue",
      "em-andamento"
    ],
    "layout": "numeros",
    "tone": "claro",
    "template": 8
  },
  {
    "id": "s13-instagram-seguidores",
    "n": 8,
    "chapter": "c02",
    "kicker": "Instagram",
    "sub": "Junho de 2024 a novembro de 2026",
    "title": "A base de seguidores cresceu 19,7%",
    "blocks": [
      {
        "key": "saldo",
        "kind": "lede",
        "value": "866",
        "text": "O perfil ganhou 866 seguidores desde o primeiro mês de acompanhamento."
      }
    ],
    "data": {
      "seguidores": [
        {
          "label": "Jun. 2024",
          "date": "2024-06-30",
          "value": 4405,
          "display": "4.405"
        },
        {
          "label": "Dez. 2024",
          "date": "2024-12-31",
          "value": 4547,
          "display": "4.547"
        },
        {
          "label": "Dez. 2025",
          "date": "2025-12-31",
          "value": 4875,
          "display": "4.875"
        },
        {
          "label": "Nov. 2026",
          "date": "2026-11-30",
          "value": 5271,
          "display": "5.271"
        }
      ]
    },
    "source": "Instagram, planilhas do SENGE-BA e Portal Look",
    "links": [
      {
        "label": "Instagram",
        "href": "https://www.instagram.com/sengeba/"
      }
    ],
    "status": [
      "dado"
    ],
    "layout": "grafico",
    "tone": "escuro",
    "template": 13
  },
  {
    "id": "s14-julho-e-dezembro",
    "n": 9,
    "chapter": "c02",
    "kicker": "Instagram",
    "sub": "2025",
    "title": "Julho liderou em interações. Dezembro teve o maior alcance.",
    "blocks": [
      {
        "key": "julho",
        "kind": "destaque",
        "label": "Julho",
        "value": "4.282",
        "text": "O perfil registrou 1.786 compartilhamentos no mês. No ano, somou 21.661 interações."
      },
      {
        "key": "dezembro",
        "kind": "destaque",
        "label": "Dezembro",
        "value": "241.625",
        "text": "Esse foi o maior alcance mensal do ano. A métrica inclui a distribuição por anúncios."
      }
    ],
    "data": {
      "unidades": [
        {
          "label": "Julho",
          "value": 4282,
          "display": "interações"
        },
        {
          "label": "Dezembro",
          "value": 241625,
          "display": "contas alcançadas"
        }
      ]
    },
    "source": "Instagram, planilha SENGE de 2025",
    "links": [],
    "status": [
      "dado"
    ],
    "layout": "numeros",
    "tone": "claro",
    "template": 14
  },
  {
    "id": "s15-interacoes-no-inicio-do-ano",
    "n": 10,
    "chapter": "c02",
    "kicker": "Instagram",
    "sub": "Janeiro a novembro de cada ano",
    "title": "Mais seguidores e menos interações",
    "question": "Por que as interações se concentraram no início do ano?",
    "blocks": [
      {
        "key": "seguidores",
        "kind": "lede",
        "text": "Em novembro de 2026, o perfil tinha 409 seguidores a mais que um ano antes, alta de 8,4%."
      },
      {
        "key": "queda",
        "kind": "paragrafo",
        "text": "As interações caíram 12% no período."
      },
      {
        "key": "trimestre",
        "kind": "destaque",
        "value": "85%",
        "text": "das interações de 2026 até novembro ocorreram no primeiro trimestre. Foram 13.535 de janeiro a março."
      }
    ],
    "data": {
      "interacoes": [
        {
          "label": "2025",
          "value": 18020,
          "display": "18.020"
        },
        {
          "label": "2026",
          "value": 15860,
          "display": "15.860"
        }
      ]
    },
    "source": "Instagram, planilha SENGE de 2025 e Portal Look em 03/12/2026",
    "links": [],
    "status": [
      "dado"
    ],
    "layout": "grafico",
    "tone": "claro",
    "template": 15
  },
  {
    "id": "s11-canal-808-inscritos",
    "n": 11,
    "chapter": "c02",
    "kicker": "YouTube",
    "sub": "Evolução do canal",
    "title": "O canal chegou a 808 inscritos",
    "question": "Quantos inscritos o canal tem hoje?",
    "blocks": [
      {
        "key": "r1",
        "kind": "item",
        "label": "01/01/2025",
        "text": "720 inscritos, 94 vídeos e 12.152 visualizações acumuladas."
      },
      {
        "key": "r2",
        "kind": "item",
        "label": "31/12/2025",
        "text": "801 inscritos, 106 vídeos e 15.492 visualizações acumuladas."
      },
      {
        "key": "r3",
        "kind": "item",
        "label": "18/12/2026",
        "text": "808 inscritos, 108 vídeos e 16.644 visualizações acumuladas."
      },
      {
        "key": "saldo",
        "kind": "nota",
        "text": "Em 2024, o [canal](https://www.youtube.com/@SengeBahia) registrou 3.136 visualizações, 288,3 horas assistidas e 70 novos inscritos. As oito lives tiveram média de 124 visualizações. Em 2026, o saldo até 18/12 foi de 1.152 visualizações, sete inscritos e dois vídeos."
      }
    ],
    "data": {
      "canal": [
        {
          "label": "01/01/2025",
          "date": "2025-01-01",
          "value": 720,
          "display": "720",
          "note": "94|12.152"
        },
        {
          "label": "31/12/2025",
          "date": "2025-12-31",
          "value": 801,
          "display": "801",
          "note": "106|15.492"
        },
        {
          "label": "18/12/2026",
          "date": "2026-12-18",
          "value": 808,
          "display": "808",
          "note": "108|16.644"
        }
      ]
    },
    "source": "Relatório Anual 2024 e histórico do canal via vidIQ até 18/12/2026",
    "links": [
      {
        "label": "canal",
        "href": "https://www.youtube.com/@SengeBahia"
      }
    ],
    "status": [
      "dado"
    ],
    "layout": "grafico",
    "tone": "claro",
    "template": 11
  },
  {
    "id": "s12-video-de-2024",
    "n": 12,
    "chapter": "c02",
    "kicker": "YouTube",
    "sub": "Acervo",
    "title": "Debates e memória da engenharia",
    "blocks": [
      {
        "key": "mar25",
        "kind": "item",
        "label": "Março de 2025",
        "text": "[Desafios e conquistas das mulheres na engenharia](https://www.youtube.com/watch?v=1Ng4oi8f260)"
      },
      {
        "key": "jun25",
        "kind": "item",
        "label": "Junho de 2025",
        "text": "[Instalação de carregadores de veículos em edifícios](https://www.youtube.com/watch?v=dDdmr30u5uI)"
      },
      {
        "key": "dez25",
        "kind": "item",
        "label": "Dezembro de 2025",
        "value": "566",
        "text": "[A nova Politécnica](https://www.youtube.com/watch?v=81Qvbe-hGuw), com 566 visualizações até a consulta"
      },
      {
        "key": "janfev26",
        "kind": "item",
        "label": "[Jan.](https://www.youtube.com/watch?v=D1iIegwoBfs) e [fev.](https://www.youtube.com/watch?v=rxpyT4oejhQ) de 2026",
        "text": "O futuro da universidade pública no Brasil, em duas transmissões"
      },
      {
        "key": "piso",
        "kind": "item",
        "label": "Acervo",
        "text": "O vídeo sobre [Rubens Paiva e o piso profissional](https://www.youtube.com/watch?v=1a46NgmUb8s) registrou 746 visualizações no relatório de 2024. O total acumulado chegou a 1.020 em dezembro de 2026."
      }
    ],
    "source": "Relatório 2024 e YouTube, 18/12/2026",
    "links": [
      {
        "label": "Desafios e conquistas das mulheres na engenharia",
        "href": "https://www.youtube.com/watch?v=1Ng4oi8f260"
      },
      {
        "label": "Instalação de carregadores de veículos em edifícios",
        "href": "https://www.youtube.com/watch?v=dDdmr30u5uI"
      },
      {
        "label": "A nova Politécnica",
        "href": "https://www.youtube.com/watch?v=81Qvbe-hGuw"
      },
      {
        "label": "Jan.",
        "href": "https://www.youtube.com/watch?v=D1iIegwoBfs"
      },
      {
        "label": "fev.",
        "href": "https://www.youtube.com/watch?v=rxpyT4oejhQ"
      },
      {
        "label": "Rubens Paiva e a história do salário mínimo profissional",
        "href": "https://www.youtube.com/watch?v=1a46NgmUb8s"
      }
    ],
    "status": [
      "dado"
    ],
    "layout": "comparacao",
    "tone": "claro",
    "template": 0
  },
  {
    "id": "planejamento",
    "title": "Planejamento para 2027",
    "kicker": "Parte 2  /  Próximos passos",
    "blocks": [
      {
        "key": "abertura",
        "kind": "item",
        "label": "",
        "text": "O SENGE-BA completa 90 anos. Quais iniciativas a diretoria quer priorizar?"
      }
    ],
    "tone": "escuro",
    "status": [
      "contexto"
    ],
    "layout": "abertura",
    "links": [],
    "template": 0,
    "n": 13,
    "chapter": "c03"
  },
  {
    "id": "s19-acoes-do-primeiro-trimestre",
    "n": 14,
    "chapter": "c03",
    "kicker": "Plano de relacionamento",
    "sub": "2027",
    "title": "Ações previstas para o primeiro trimestre",
    "blocks": [
      {
        "key": "jan",
        "kind": "item",
        "label": "Janeiro",
        "value": "[Um benefício por semana](https://sengeba.org.br/beneficios/)",
        "status": "prevista",
        "text": "Mostrar como acessar cursos, assessoria jurídica, orientações sobre homologação e a Área do Associado."
      },
      {
        "key": "fev",
        "kind": "item",
        "label": "Fevereiro",
        "value": "Escuta da Engenharia",
        "status": "prevista",
        "text": "Colocar carreira, direitos, fiscalização e capacitação em votação. Divulgar o tema escolhido e a data da resposta."
      },
      {
        "key": "mar",
        "kind": "item",
        "label": "Março",
        "value": "Trilha prática do associado",
        "status": "prevista",
        "text": "Gravar a tela do celular para explicar como localizar um serviço no site e falar com a equipe."
      }
    ],
    "source": "Portal Look de 13/11/2026. A pesquisa de satisfação prevista para dezembro de 2026 ainda precisa de confirmação.",
    "links": [
      {
        "label": "Um benefício por semana",
        "href": "https://sengeba.org.br/beneficios/"
      }
    ],
    "status": [
      "prevista"
    ],
    "layout": "linha-do-tempo",
    "tone": "claro",
    "template": 19
  },
  {
    "id": "s17-90-anos-em-nove-historias",
    "n": 15,
    "chapter": "c04",
    "kicker": "Campanha proposta",
    "sub": "Setembro de 2027",
    "title": "Nove histórias para os 90 anos do SENGE-BA",
    "question": "Como contar 90 anos em nove histórias?",
    "blocks": [
      {
        "key": "data",
        "kind": "nota",
        "text": "27 de setembro de 1937 a [27 de setembro de 2027](https://sengeba.org.br/quem-somos/)"
      },
      {
        "key": "ritmo",
        "kind": "proposta",
        "status": "proposta",
        "text": "De janeiro a setembro, uma história por mês. Uma foto ou um documento do acervo aproxima um associado que viveu aquele momento de alguém que está entrando na profissão."
      },
      {
        "key": "aniversario",
        "kind": "proposta",
        "status": "proposta",
        "text": "No aniversário, reunir as nove histórias no site e promover uma conversa ao vivo entre gerações."
      }
    ],
    "links": [
      {
        "label": "27 de setembro de 2027",
        "href": "https://sengeba.org.br/quem-somos/"
      }
    ],
    "status": [
      "proposta"
    ],
    "layout": "abertura",
    "tone": "escuro",
    "template": 17
  },
  {
    "id": "s18-primeiro-episodio",
    "n": 16,
    "chapter": "c04",
    "kicker": "Proposta",
    "sub": "Episódio de abertura",
    "title": "Quando você descobriu que existia um piso profissional?",
    "blocks": [
      {
        "key": "roteiro",
        "kind": "proposta",
        "status": "proposta",
        "text": "Abrir com um trecho do vídeo sobre Rubens Paiva. Ouvir um recém-formado sobre a primeira proposta de emprego e perguntar à equipe jurídica onde buscar orientação."
      },
      {
        "key": "circulacao",
        "kind": "proposta",
        "status": "proposta",
        "text": "Publicar a conversa no YouTube, levar a pergunta ao Instagram e reunir no site o vídeo, a resposta e o link para atendimento jurídico."
      }
    ],
    "source": "Campanha de 90 anos do SENGE-BA",
    "links": [],
    "status": [
      "proposta"
    ],
    "layout": "tipografica",
    "tone": "claro",
    "image": {
      "src": "./ilustracoes/primeiro-episodio.jpg",
      "alt": "Ilustração de uma jovem engenheira segurando uma planta de projeto diante de um círculo vermelho",
      "side": "right",
      "width": 49.69
    },
    "template": 18
  },
  {
    "id": "comunicacao-assembleias",
    "title": "Antes e depois de cada assembleia",
    "kicker": "Proposta  /  Mobilização",
    "blocks": [
      {
        "key": "antes",
        "kind": "item",
        "label": "Antes",
        "text": "Enviar um lembrete ao grupo com a pauta, o horário e o acesso à reunião. Recolher dúvidas da categoria."
      },
      {
        "key": "apos",
        "kind": "item",
        "label": "Depois",
        "text": "Publicar no site o resumo validado pela diretoria. Destacar as decisões, quem será afetado e a próxima data."
      },
      {
        "key": "retorno",
        "kind": "item",
        "label": "No grupo",
        "text": "Compartilhar o link e retomar os pontos pendentes na convocação seguinte."
      }
    ],
    "tone": "escuro",
    "status": [
      "proposta"
    ],
    "layout": "diagrama",
    "links": [],
    "template": 0,
    "n": 17,
    "chapter": "c04"
  },
  {
    "id": "s20-primeiro-contrato",
    "n": 18,
    "chapter": "c04",
    "kicker": "Proposta",
    "sub": "Universidades",
    "title": "Meu primeiro contrato de engenharia",
    "blocks": [
      {
        "key": "encontros",
        "kind": "proposta",
        "status": "proposta",
        "text": "Realizar um encontro em Salvador e outro no interior, em parceria com universidades e empresas juniores."
      },
      {
        "key": "vaga",
        "kind": "proposta",
        "status": "proposta",
        "text": "Analisar uma vaga fictícia com a equipe jurídica. O cargo combina com as atividades? Onde consultar o piso? Publicar as respostas em um guia no site, com acesso à filiação."
      }
    ],
    "links": [],
    "status": [
      "proposta"
    ],
    "layout": "proposta",
    "tone": "escuro",
    "image": {
      "src": "./ilustracoes/primeiro-contrato.jpg",
      "alt": "Ilustração de mãos traçando uma planta com régua e lápis",
      "side": "right",
      "width": 49.53
    },
    "template": 20
  },
  {
    "id": "s21-pergunta-do-interior",
    "n": 19,
    "chapter": "c04",
    "kicker": "Proposta",
    "sub": "Quintas da Engenharia",
    "title": "Uma pergunta do interior para a próxima edição",
    "blocks": [
      {
        "key": "convite",
        "kind": "lede",
        "status": "proposta",
        "text": "A cada dois meses, um associado de outra cidade abre a conversa. Um profissional de saneamento pode mostrar como sua equipe acompanha o abastecimento de água na estiagem."
      },
      {
        "key": "perguntas",
        "kind": "item",
        "label": "Perguntas",
        "text": "O público envia perguntas sobre o tema."
      },
      {
        "key": "resposta",
        "kind": "item",
        "label": "Resposta",
        "text": "A diretoria responde à mais votada na próxima edição das Quintas da Engenharia."
      },
      {
        "key": "retorno",
        "kind": "item",
        "label": "Retorno",
        "text": "O trecho da resposta volta ao grupo e à pessoa que fez a pergunta."
      }
    ],
    "links": [],
    "status": [
      "proposta"
    ],
    "layout": "diagrama",
    "tone": "claro",
    "template": 21
  },
  {
    "id": "s16-depois-do-clique",
    "n": 20,
    "chapter": "c04",
    "kicker": "Proposta",
    "sub": "Acompanhamento em 2027",
    "title": "O que acontece depois do clique?",
    "blocks": [
      {
        "key": "pergunta",
        "kind": "pergunta",
        "text": "Quantas pessoas procuram atendimento ou se filiam ao sindicato depois de ver uma publicação?"
      },
      {
        "key": "medir",
        "kind": "proposta",
        "label": "Como medir",
        "status": "proposta",
        "text": "Identificar os links de cada canal e registrar com a secretaria a origem dos pedidos. Comparar cliques, solicitações de atendimento e filiações concluídas."
      }
    ],
    "links": [],
    "status": [
      "proposta"
    ],
    "layout": "proposta",
    "tone": "vermelho",
    "template": 16
  },
  {
    "id": "prioridades",
    "title": "Quais propostas devem vir primeiro?",
    "kicker": "Decisão  /  Escolha até três iniciativas",
    "blocks": [
      {
        "key": "noventa-anos",
        "kind": "item",
        "label": "Ordem   (     )",
        "text": "90 anos em nove histórias"
      },
      {
        "key": "assembleias",
        "kind": "item",
        "label": "Ordem   (     )",
        "text": "Assembleias com lembrete e resumo"
      },
      {
        "key": "primeiro-contrato",
        "kind": "item",
        "label": "Ordem   (     )",
        "text": "Meu primeiro contrato de engenharia"
      },
      {
        "key": "pergunta-do-interior",
        "kind": "item",
        "label": "Ordem   (     )",
        "text": "Uma pergunta do interior"
      }
    ],
    "tone": "claro",
    "status": [
      "decisao"
    ],
    "layout": "diagrama",
    "links": [],
    "template": 0,
    "n": 21,
    "chapter": "c04"
  },
  {
    "id": "s22-o-que-a-diretoria-decide",
    "n": 22,
    "chapter": "c04",
    "kicker": "Decisões",
    "sub": "Cronograma sugerido",
    "title": "O que definir para cada prioridade",
    "blocks": [
      {
        "key": "jan",
        "kind": "item",
        "label": "Janeiro",
        "value": "Equipe da campanha",
        "status": "decisao",
        "text": "Se a campanha for escolhida, indicar a equipe que vai organizar o acervo, convidar os entrevistados e validar os episódios."
      },
      {
        "key": "fev",
        "kind": "item",
        "label": "Fevereiro",
        "value": "Parceiros e interior",
        "status": "decisao",
        "text": "Se os encontros ou a série do interior forem escolhidos, definir os parceiros e o município de estreia."
      },
      {
        "key": "mar",
        "kind": "item",
        "label": "Março",
        "value": "Metas do trimestre",
        "status": "decisao",
        "text": "Revisar horas assistidas, acessos aos serviços, participação nas assembleias e filiações por origem para definir as metas seguintes."
      },
      {
        "key": "fecho",
        "kind": "nota",
        "text": "Registrar para cada escolha o responsável, a primeira entrega, o prazo e o indicador de resultado."
      }
    ],
    "links": [],
    "status": [
      "decisao"
    ],
    "layout": "decisao",
    "tone": "escuro",
    "template": 22
  }
];

export const statusLabel: Record<string, string> = {
  contexto: 'Contexto',
  entregue: 'Entregue',
  'em-andamento': 'Em andamento',
  prevista: 'Prevista',
  proposta: 'Proposta',
  dado: 'Dado',
  decisao: 'Para decidir',
};
