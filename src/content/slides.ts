import type { Chapter, Slide } from './types';

export const chapters: Chapter[] = [
  {
    "id": "c01",
    "number": "01",
    "title": "Redes sociais"
  },
  {
    "id": "c02",
    "number": "02",
    "title": "Ações"
  },
  {
    "id": "c03",
    "number": "03",
    "title": "Resultados"
  },
  {
    "id": "c04",
    "number": "04",
    "title": "Planejamento 2027"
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
    "id": "redes-sociais",
    "chapter": "c01",
    "template": 27,
    "layout": "abertura",
    "kicker": "Capítulo 01",
    "title": "Redes sociais",
    "blocks": [
      {
        "key": "abertura",
        "kind": "lede",
        "text": "A evolução do Instagram e do canal Senge Bahia no YouTube."
      }
    ],
    "links": [],
    "status": [
      "contexto"
    ],
    "tone": "escuro",
    "n": 2
  },
  {
    "id": "instagram-painel",
    "template": 23,
    "kicker": "Instagram",
    "sub": "Janeiro a novembro de 2026",
    "title": "O Instagram em 2026",
    "blocks": [
      {
        "key": "views",
        "kind": "item",
        "label": "Visualizações",
        "value": "171.097",
        "text": ""
      },
      {
        "key": "interactions",
        "kind": "item",
        "label": "Interações",
        "value": "15.860",
        "text": ""
      },
      {
        "key": "shares",
        "kind": "item",
        "label": "Compartilhamentos",
        "value": "5.491",
        "text": ""
      },
      {
        "key": "followers",
        "kind": "item",
        "label": "Seguidores em novembro",
        "value": "5.271",
        "text": ""
      },
      {
        "key": "new",
        "kind": "item",
        "label": "Novos seguidores",
        "value": "1.200",
        "text": ""
      },
      {
        "key": "likes",
        "kind": "item",
        "label": "Curtidas",
        "value": "3.982",
        "text": ""
      },
      {
        "kind": "nota",
        "key": "nota",
        "text": "Em fevereiro, o perfil passou de 5 mil seguidores. Foi o mês com mais visualizações (41.149) e mais novos seguidores (250)."
      }
    ],
    "source": "Portal Look, Instagram do SENGE-BA, atualização de 03/12/2026",
    "links": [],
    "status": [
      "dado"
    ],
    "layout": "grafico",
    "tone": "claro",
    "n": 3,
    "chapter": "c01"
  },
  {
    "id": "s13-instagram-seguidores",
    "n": 4,
    "chapter": "c01",
    "kicker": "Instagram",
    "sub": "Junho de 2024 a novembro de 2026",
    "title": "A base de seguidores cresceu 19,7%",
    "blocks": [
      {
        "key": "saldo",
        "kind": "lede",
        "value": "866",
        "text": "A base cresceu em 866 seguidores desde junho de 2024. Entre dezembro de 2025 e novembro de 2026, o aumento foi de 396."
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
    "tone": "claro",
    "template": 13
  },
  {
    "id": "instagram-meses",
    "template": 25,
    "kicker": "Instagram",
    "sub": "Janeiro a novembro de 2026",
    "title": "85% das interações ocorreram até março",
    "blocks": [
      {
        "kind": "nota",
        "key": "nota",
        "text": "Foram 13.535 interações no primeiro trimestre e 2.325 nos oito meses seguintes. Janeiro teve 2.225 compartilhamentos."
      }
    ],
    "source": "Portal Look, Instagram do SENGE-BA, atualização de 03/12/2026",
    "links": [],
    "status": [
      "dado"
    ],
    "layout": "grafico",
    "tone": "claro",
    "data": {
      "interacoes": [
        {
          "label": "Jan",
          "value": 5071,
          "display": "5.071"
        },
        {
          "label": "Fev",
          "value": 4156,
          "display": "4.156"
        },
        {
          "label": "Mar",
          "value": 4308,
          "display": "4.308"
        },
        {
          "label": "Abr",
          "value": 1061,
          "display": "1.061"
        },
        {
          "label": "Mai",
          "value": 407,
          "display": "407"
        },
        {
          "label": "Jun",
          "value": 297,
          "display": "297"
        },
        {
          "label": "Jul",
          "value": 106,
          "display": "106"
        },
        {
          "label": "Ago",
          "value": 133,
          "display": "133"
        },
        {
          "label": "Set",
          "value": 162,
          "display": "162"
        },
        {
          "label": "Out",
          "value": 116,
          "display": "116"
        },
        {
          "label": "Nov",
          "value": 43,
          "display": "43"
        }
      ]
    },
    "n": 5,
    "chapter": "c01"
  },
  {
    "id": "s11-canal-808-inscritos",
    "n": 6,
    "chapter": "c01",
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
        "text": "Em 2026, o [canal](https://www.youtube.com/@SengeBahia) somou 1.152 visualizações e sete inscritos até 18/12. O acervo passou de 106 para 108 vídeos."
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
    "n": 7,
    "chapter": "c01",
    "kicker": "YouTube",
    "sub": "Acervo",
    "title": "Debates e memória da engenharia",
    "blocks": [
      {
        "key": "lives",
        "label": "2024",
        "kind": "item",
        "text": "Em oito lives, a média foi de 124 visualizações. No ano, o canal teve 3.136 visualizações, 288,3 horas assistidas e 70 novos inscritos."
      },
      {
        "key": "temas",
        "label": "Mar. e jun. de 2025",
        "kind": "item",
        "text": "[Mulheres na engenharia](https://www.youtube.com/watch?v=1Ng4oi8f260) e [carregadores de veículos em edifícios](https://www.youtube.com/watch?v=dDdmr30u5uI)."
      },
      {
        "key": "dez25",
        "kind": "item",
        "label": "Dezembro de 2025",
        "value": "566",
        "text": "[A nova Politécnica](https://www.youtube.com/watch?v=81Qvbe-hGuw) teve 566 visualizações até a consulta."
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
        "text": "[Rubens Paiva e o piso profissional](https://www.youtube.com/watch?v=1a46NgmUb8s) passou de 746 visualizações no relatório de 2024 para 1.020 em dezembro de 2026."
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
    "id": "acoes",
    "chapter": "c02",
    "template": 27,
    "layout": "abertura",
    "kicker": "Capítulo 02",
    "title": "Ações",
    "blocks": [
      {
        "key": "abertura",
        "kind": "lede",
        "text": "Produção de conteúdo, eventos e atualização do site do sindicato."
      }
    ],
    "links": [],
    "status": [
      "contexto"
    ],
    "tone": "escuro",
    "n": 8
  },
  {
    "id": "s03-rotina-das-publicacoes",
    "n": 9,
    "chapter": "c02",
    "kicker": "Produção",
    "sub": "Junho a dezembro de 2024",
    "title": "Os primeiros meses de trabalho",
    "blocks": [
      {
        "key": "pedidos",
        "kind": "destaque",
        "value": "114",
        "label": "pedidos pelo WhatsApp",
        "text": "Entre os pedidos recebidos pela Look, 51 foram de cards, 25 de vídeos e 12 de edição de vídeo."
      },
      {
        "key": "publicacoes",
        "kind": "destaque",
        "value": "192",
        "label": "publicações no Instagram",
        "text": "As publicações incluíram o Minuto da Engenharia e chamadas para eventos. O perfil registrou 5.663 interações no período."
      }
    ],
    "source": "Relatório Anual 2024 e planilha SENGE de 2024",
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
    "n": 10,
    "chapter": "c02",
    "kicker": "Eventos",
    "sub": "2025",
    "title": "Encontros com a categoria",
    "blocks": [
      {
        "key": "encontros",
        "kind": "paragrafo",
        "status": "entregue",
        "text": "A Feijoada de Yemanjá reuniu associados. Em outro encontro, pré-candidatos ouviram as demandas da categoria."
      },
      {
        "key": "look",
        "kind": "paragrafo",
        "status": "entregue",
        "text": "A Look preparou convites, divulgou a FEN e criou um kit para eventos."
      },
      {
        "key": "ano",
        "kind": "nota",
        "text": "No Instagram, o ano fechou com 21.661 interações. Julho teve 1.786 compartilhamentos."
      }
    ],
    "source": "Portal Look e planilha SENGE de 2025",
    "links": [],
    "status": [
      "entregue"
    ],
    "layout": "tipografica",
    "tone": "claro",
    "image": {
      "src": "./ilustracoes/encontros.jpg",
      "alt": "Ilustração de uma plateia com mãos levantadas diante de um círculo vermelho",
      "side": "left",
      "width": 48.75
    },
    "template": 4
  },
  {
    "id": "s08-entregue-e-em-pauta",
    "n": 11,
    "chapter": "c02",
    "kicker": "Comunicação institucional",
    "sub": "2025 e 2026",
    "title": "Ações concluídas e em andamento",
    "blocks": [
      {
        "key": "concluidas",
        "kind": "item",
        "value": "8",
        "label": "Concluídas",
        "status": "entregue",
        "text": "Cinco ações em 2025 e três em 2026. Neste ano, a Look atualizou o perfil no Google, gravou depoimentos de associados e produziu o vídeo de aniversário."
      },
      {
        "key": "andamento",
        "kind": "item",
        "value": "2",
        "label": "Em andamento",
        "status": "em-andamento",
        "text": "Grupo de associados e programa de atendimento jurídico."
      },
      {
        "kind": "nota",
        "key": "convocacao",
        "label": "Mobilização",
        "text": "Em 14/11, o site publicou a [convocação da Zeentech](https://sengeba.org.br/assembleia-geral-zeentech/) para a assembleia de 19/11."
      }
    ],
    "source": "Portal Look, ações em 13/11/2026 e site do SENGE-BA",
    "links": [
      {
        "label": "Convocação",
        "href": "https://sengeba.org.br/assembleia-geral-zeentech/"
      }
    ],
    "status": [
      "entregue",
      "em-andamento"
    ],
    "layout": "numeros",
    "tone": "claro",
    "template": 8
  },
  {
    "id": "s06-entrada-do-site",
    "n": 12,
    "chapter": "c02",
    "kicker": "Site",
    "sub": "[sengeba.org.br](https://sengeba.org.br/)",
    "title": "Os serviços na página inicial",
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
    "id": "resultados",
    "chapter": "c03",
    "template": 27,
    "layout": "abertura",
    "kicker": "Capítulo 03",
    "title": "Resultados",
    "blocks": [
      {
        "key": "abertura",
        "kind": "lede",
        "text": "O que mudou na participação do público e no uso dos canais."
      }
    ],
    "links": [],
    "status": [
      "contexto"
    ],
    "tone": "escuro",
    "n": 13
  },
  {
    "id": "instagram-comparativo",
    "template": 24,
    "kicker": "Instagram",
    "sub": "Janeiro a novembro de 2025 e 2026",
    "title": "Mais seguidores e menos interações",
    "blocks": [
      {
        "kind": "nota",
        "key": "nota",
        "text": "O perfil terminou novembro com 409 seguidores a mais que em 2025. No mesmo intervalo de 11 meses, registrou 2.160 interações a menos."
      }
    ],
    "source": "Instagram, planilha SENGE de 2025 e Portal Look em 03/12/2026",
    "links": [],
    "status": [
      "dado"
    ],
    "layout": "grafico",
    "tone": "claro",
    "table": {
      "columns": [
        "Indicador",
        "2025",
        "2026",
        "Variação"
      ],
      "rows": [
        [
          "Seguidores em novembro",
          "4.862",
          "5.271",
          "+8,4%"
        ],
        [
          "Novos seguidores",
          "1.039",
          "1.200",
          "+15,5%"
        ],
        [
          "Interações",
          "18.020",
          "15.860",
          "−12,0%"
        ],
        [
          "Compartilhamentos",
          "6.867",
          "5.491",
          "−20,0%"
        ],
        [
          "Salvamentos",
          "81",
          "150",
          "+85,2%"
        ]
      ]
    },
    "n": 14,
    "chapter": "c03"
  },
  {
    "id": "instagram-destaques",
    "template": 26,
    "kicker": "Instagram",
    "sub": "De 2024 a 2026",
    "title": "Alcance e interações tiveram picos distintos",
    "blocks": [
      {
        "kind": "nota",
        "key": "nota",
        "text": "Em julho de 2026, 38.109 contas viram o conteúdo e houve 106 interações. Em janeiro, 3.334 contas viram o conteúdo e houve 5.071 interações."
      }
    ],
    "source": "Planilhas SENGE e Portal Look. O alcance inclui anúncios e conta cada perfil uma vez por mês.",
    "links": [],
    "status": [
      "dado"
    ],
    "layout": "grafico",
    "tone": "claro",
    "table": {
      "columns": [
        "Período",
        "Maior alcance mensal",
        "Mais interações no mês"
      ],
      "rows": [
        [
          "Jun. a dez. 2024",
          "188.796 em agosto",
          "2.205 em outubro"
        ],
        [
          "Jan. a dez. 2025",
          "241.625 em dezembro",
          "4.282 em julho"
        ],
        [
          "Jan. a nov. 2026",
          "38.109 em julho",
          "5.071 em janeiro"
        ]
      ]
    },
    "n": 15,
    "chapter": "c03"
  },
  {
    "id": "balanco-canais",
    "chapter": "c03",
    "template": 0,
    "layout": "comparacao",
    "kicker": "Síntese",
    "sub": "2026",
    "title": "O que os canais mostram",
    "blocks": [
      {
        "key": "participacao",
        "label": "Instagram",
        "kind": "item",
        "text": "De janeiro a novembro, o perfil registrou 69 salvamentos a mais e 1.376 compartilhamentos a menos que no mesmo período de 2025."
      },
      {
        "key": "memoria",
        "label": "YouTube",
        "kind": "item",
        "text": "O vídeo sobre o piso profissional passou de 746 para 1.020 visualizações desde o relatório de 2024. O acervo segue atraindo público."
      },
      {
        "key": "servicos",
        "label": "Acesso aos serviços",
        "kind": "item",
        "text": "O Instagram registrou quatro toques nos links do perfil até novembro. Os dados disponíveis não indicam quantos geraram atendimentos ou filiações."
      }
    ],
    "links": [],
    "status": [
      "dado"
    ],
    "source": "Planilha SENGE de 2025, Portal Look, relatório de 2024 e canal Senge Bahia",
    "tone": "claro",
    "n": 16
  },
  {
    "id": "planejamento",
    "chapter": "c04",
    "template": 27,
    "layout": "abertura",
    "kicker": "Capítulo 04",
    "title": "Planejamento 2027",
    "blocks": [
      {
        "key": "abertura",
        "kind": "lede",
        "text": "A agenda do trimestre e quatro propostas para celebrar os 90 anos do sindicato."
      }
    ],
    "links": [],
    "status": [
      "contexto"
    ],
    "tone": "escuro",
    "n": 17
  },
  {
    "id": "s19-acoes-do-primeiro-trimestre",
    "n": 18,
    "chapter": "c04",
    "kicker": "Ações previstas",
    "sub": "2027",
    "title": "Agenda do primeiro trimestre",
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
    "n": 19,
    "chapter": "c04",
    "kicker": "Proposta 1 de 4",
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
        "text": "De janeiro a setembro, publicar uma história por mês. Uma foto do acervo reúne um associado que viveu aquele momento e alguém que está entrando na profissão."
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
    "layout": "proposta",
    "tone": "claro",
    "template": 17
  },
  {
    "id": "s18-primeiro-episodio",
    "n": 20,
    "chapter": "c04",
    "kicker": "Proposta 1 de 4",
    "sub": "Episódio de abertura",
    "title": "Quando você descobriu o piso profissional?",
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
    "title": "Como mobilizar a categoria nas assembleias",
    "kicker": "Proposta 2 de 4",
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
    "tone": "claro",
    "status": [
      "proposta"
    ],
    "layout": "diagrama",
    "links": [],
    "template": 0,
    "n": 21,
    "chapter": "c04",
    "sub": "Mobilização"
  },
  {
    "id": "s20-primeiro-contrato",
    "n": 22,
    "chapter": "c04",
    "kicker": "Proposta 3 de 4",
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
    "tone": "claro",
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
    "n": 23,
    "chapter": "c04",
    "kicker": "Proposta 4 de 4",
    "sub": "Quintas da Engenharia",
    "title": "Uma pergunta do interior",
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
    "n": 24,
    "chapter": "c04",
    "kicker": "Indicadores",
    "sub": "Acompanhamento em 2027",
    "title": "O que acontece depois do clique?",
    "blocks": [
      {
        "key": "pergunta",
        "kind": "pergunta",
        "text": "Como descobrir se uma publicação levou alguém a procurar atendimento ou a se filiar ao sindicato?"
      },
      {
        "key": "medir",
        "kind": "proposta",
        "label": "Como medir",
        "status": "proposta",
        "text": "Usar um link por canal e registrar a origem dos pedidos na secretaria. Comparar, todo mês, cliques, atendimentos e novas filiações."
      }
    ],
    "links": [],
    "status": [
      "proposta"
    ],
    "layout": "proposta",
    "tone": "claro",
    "template": 16
  },
  {
    "id": "prioridades",
    "title": "Quais iniciativas devem vir primeiro?",
    "kicker": "Decisão",
    "blocks": [
      {
        "key": "0",
        "kind": "item",
        "label": "90 anos",
        "text": "Medir horas assistidas e compartilhamentos de cada história."
      },
      {
        "key": "1",
        "kind": "item",
        "label": "Assembleias",
        "text": "Comparar a presença nas reuniões antes e depois dos lembretes."
      },
      {
        "key": "2",
        "kind": "item",
        "label": "Primeiro contrato",
        "text": "Contar participantes dos encontros e acessos ao guia de contratação."
      },
      {
        "key": "3",
        "kind": "item",
        "label": "Pergunta do interior",
        "text": "Acompanhar quantos municípios participam e quantas perguntas recebem resposta."
      }
    ],
    "tone": "claro",
    "status": [
      "decisao"
    ],
    "layout": "diagrama",
    "links": [],
    "template": 0,
    "n": 25,
    "chapter": "c04",
    "sub": "Escolha até três iniciativas"
  },
  {
    "id": "s22-o-que-a-diretoria-decide",
    "n": 26,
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
        "text": "Se a campanha for escolhida, definir quem organiza o acervo, convida os entrevistados e valida cada episódio."
      },
      {
        "key": "fev",
        "kind": "item",
        "label": "Fevereiro",
        "value": "Parceiros e interior",
        "status": "decisao",
        "text": "Se os encontros ou a série do interior forem escolhidos, confirmar parceiros e município de estreia."
      },
      {
        "key": "mar",
        "kind": "item",
        "label": "Março",
        "value": "Metas do trimestre",
        "status": "decisao",
        "text": "Revisar horas assistidas, acessos aos serviços, presença nas assembleias e filiações por canal."
      },
      {
        "key": "fecho",
        "kind": "nota",
        "text": "Para cada prioridade, registrar responsável, primeira entrega, prazo e indicador."
      }
    ],
    "links": [],
    "status": [
      "decisao"
    ],
    "layout": "decisao",
    "tone": "claro",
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
