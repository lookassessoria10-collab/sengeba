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
        "text": "Eventos, mobilização da categoria e serviços no site do sindicato."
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
    "id": "s04-comunicacao-nos-encontros",
    "n": 9,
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
    "n": 10,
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
    "n": 11,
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
    "n": 12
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
    "n": 13,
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
    "n": 14,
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
    "n": 15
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
        "text": "A agenda do trimestre e sete novas ações para os associados."
      }
    ],
    "links": [],
    "status": [
      "contexto"
    ],
    "tone": "escuro",
    "n": 16
  },
  {
    "id": "s19-acoes-do-primeiro-trimestre",
    "n": 17,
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
    "id": "campanhas-do-trimestre",
    "n": 18,
    "chapter": "c04",
    "template": 32,
    "layout": "proposta",
    "kicker": "Primeiro trimestre",
    "sub": "Simulações para o Instagram",
    "title": "Três campanhas para o início do ano",
    "blocks": [
      {
        "key": "jan",
        "kind": "item",
        "label": "Janeiro",
        "text": "Precisa de orientação jurídica?",
        "value": "Um benefício por semana"
      },
      {
        "key": "fev",
        "kind": "item",
        "label": "Fevereiro",
        "text": "Que assunto o sindicato deve debater?",
        "value": "Escuta da Engenharia"
      },
      {
        "key": "mar",
        "kind": "item",
        "label": "Março",
        "text": "Como entrar na Área do Associado?",
        "value": "Trilha prática do associado"
      }
    ],
    "links": [],
    "status": [
      "proposta"
    ],
    "tone": "claro"
  },
  {
    "id": "personagem",
    "chapter": "c04",
    "template": 28,
    "layout": "proposta",
    "kicker": "Proposta 1 de 7",
    "sub": "Personagem do SENGE-BA",
    "title": "Quem vai apresentar o SENGE-BA?",
    "blocks": [
      {
        "key": "tema",
        "kind": "item",
        "label": "Pauta de estreia",
        "text": "Por que uma rua alaga e a outra não?"
      },
      {
        "key": "a",
        "kind": "item",
        "label": "A · Lia",
        "text": "Começa com uma pergunta de quem mora no bairro e leva a dúvida a um associado."
      },
      {
        "key": "b",
        "kind": "item",
        "label": "B · Caio",
        "text": "Abre uma planta da rua e convida um associado a mostrar o caminho da água."
      },
      {
        "key": "nota",
        "kind": "item",
        "label": "Escolha dos associados",
        "text": "Os nomes são provisórios. Os associados escolhem quem vai apresentar a série."
      }
    ],
    "links": [],
    "status": [
      "proposta"
    ],
    "tone": "claro",
    "n": 19
  },
  {
    "id": "escolha-associados",
    "chapter": "c04",
    "template": 0,
    "layout": "proposta",
    "kicker": "Proposta 1 de 7",
    "sub": "Votação dos associados",
    "title": "Uma pauta, dois vídeos e um voto",
    "blocks": [
      {
        "key": "teste",
        "kind": "item",
        "label": "Apresentação",
        "text": "Lia começa na rua, com a pergunta de um morador. Caio começa pelo mapa. Os associados assistem a dois vídeos de 20 segundos sobre alagamentos."
      },
      {
        "key": "escolha",
        "kind": "item",
        "label": "Votação",
        "text": "A proposta é abrir a votação por sete dias na Área do Associado. Cada associado escolhe Lia ou Caio, com direito a um voto."
      },
      {
        "key": "estreia",
        "kind": "item",
        "label": "Estreia",
        "text": "O SENGE-BA divulga o resultado e apresenta o personagem vencedor no primeiro episódio. Os associados enviam as próximas perguntas."
      }
    ],
    "links": [],
    "status": [
      "proposta"
    ],
    "tone": "claro",
    "n": 20
  },
  {
    "id": "serie-ia",
    "chapter": "c04",
    "template": 29,
    "layout": "proposta",
    "kicker": "Proposta 2 de 7",
    "sub": "Série com IA  /  Prévia de Reel",
    "title": "Engenharia à vista",
    "blocks": [
      {
        "key": "intro",
        "kind": "item",
        "label": "Formato",
        "text": "Um vídeo de 60 segundos por mês. Depois da estreia, os temas são energia eólica e abastecimento de água."
      },
      {
        "key": "1",
        "kind": "item",
        "label": "A pergunta",
        "text": "Por que uma rua alaga e a outra não?"
      },
      {
        "key": "2",
        "kind": "item",
        "label": "A cena com IA",
        "text": "O personagem compara duas ruas sob a mesma chuva. Uma tem asfalto e a outra, áreas permeáveis."
      },
      {
        "key": "3",
        "kind": "item",
        "label": "A resposta",
        "text": "Um associado explica por onde a água escoa e indica uma leitura da biblioteca. O público envia a próxima pergunta."
      },
      {
        "key": "nota",
        "kind": "item",
        "label": "Revisão",
        "text": "Um engenheiro revisa o roteiro e as imagens. As cenas criadas com IA recebem identificação."
      }
    ],
    "links": [],
    "status": [
      "proposta"
    ],
    "tone": "claro",
    "n": 21
  },
  {
    "id": "biblioteca",
    "chapter": "c04",
    "template": 33,
    "layout": "proposta",
    "kicker": "Proposta 3 de 7",
    "sub": "Simulação das capas das coleções",
    "title": "Biblioteca de Engenharia da Bahia",
    "blocks": [
      {
        "key": "busca",
        "kind": "item",
        "label": "Consulta no site",
        "text": "O associado poderá buscar artigos por tema, especialidade ou município."
      },
      {
        "key": "chuva",
        "kind": "item",
        "label": "Drenagem",
        "text": "Drenagem urbana",
        "value": "Onde a água se acumula em Salvador?"
      },
      {
        "key": "piso",
        "kind": "item",
        "label": "Pavimentação",
        "text": "Pavimentos permeáveis",
        "value": "O que muda quando o piso deixa a chuva passar?"
      },
      {
        "key": "vento",
        "kind": "item",
        "label": "Convidar um engenheiro do setor para mostrar o papel dos ventos e do relevo na escolha do terreno.",
        "text": "Energia eólica",
        "value": "Como se escolhe o lugar de uma turbina eólica?"
      },
      {
        "key": "agua",
        "kind": "item",
        "label": "Comparar os dados de consumo e de reserva de água de um município do semiárido baiano.",
        "text": "Água no semiárido",
        "value": "Como planejar o abastecimento na estiagem?"
      },
      {
        "key": "autoria",
        "kind": "item",
        "label": "Curadoria coletiva",
        "text": "Os associados indicam estudos ou enviam artigos. A comissão seleciona três leituras por mês e convida um autor para conversar."
      }
    ],
    "links": [],
    "status": [
      "proposta"
    ],
    "tone": "claro",
    "n": 22
  },
  {
    "id": "biblioteca-piloto",
    "chapter": "c04",
    "template": 30,
    "layout": "proposta",
    "kicker": "Proposta 3 de 7",
    "sub": "Prévia de fichas com links para os artigos",
    "title": "Chuva e drenagem em Salvador",
    "blocks": [
      {
        "key": "salvador",
        "kind": "item",
        "label": "Onde a água se acumula?",
        "text": "Brandão, Santos e Carelli · 2016\nO estudo mostra como os alagamentos se distribuem em Salvador.\n[Abrir artigo](https://investigacionesgeograficas.uchile.cl/index.php/IG/article/view/41433)"
      },
      {
        "key": "piso",
        "kind": "item",
        "label": "O que muda com o piso?",
        "text": "Barros e Boaventura · 2020\nO estudo compara o escoamento da chuva em diferentes pisos permeáveis.\n[Abrir artigo](https://revistas.ufg.br/reec/article/view/61831)"
      },
      {
        "key": "clube",
        "kind": "item",
        "label": "Clube de leitura",
        "text": "Em 30 minutos, um associado apresenta um caso do seu município. O grupo discute quais dados precisa reunir para avaliar o problema."
      }
    ],
    "links": [
      {
        "label": "Abrir artigo",
        "href": "https://investigacionesgeograficas.uchile.cl/index.php/IG/article/view/41433"
      },
      {
        "label": "Abrir artigo",
        "href": "https://revistas.ufg.br/reec/article/view/61831"
      }
    ],
    "status": [
      "proposta"
    ],
    "tone": "claro",
    "source": "Investigaciones Geográficas, 2016, e Revista Eletrônica de Engenharia Civil, 2020",
    "n": 23
  },
  {
    "id": "s17-90-anos-em-nove-historias",
    "n": 24,
    "chapter": "c04",
    "kicker": "Proposta 4 de 7",
    "sub": "Prévia da série dos 90 anos",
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
        "text": "De janeiro a setembro, publicar uma história por mês. Uma foto do acervo aproxima um associado que viveu aquele momento de alguém que está entrando na profissão."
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
    "n": 25,
    "chapter": "c04",
    "kicker": "Proposta 4 de 7",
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
    "title": "Antes e depois da assembleia",
    "kicker": "Proposta 5 de 7",
    "blocks": [
      {
        "key": "antes",
        "kind": "item",
        "label": "Lembrete",
        "text": "Hoje, às 19h, vamos discutir a proposta de reajuste. Que dúvida você quer levar à assembleia?"
      },
      {
        "key": "apos",
        "kind": "item",
        "label": "Resumo",
        "text": "A categoria pediu outra rodada de negociação. A diretoria trará a resposta na próxima assembleia."
      },
      {
        "key": "retorno",
        "kind": "item",
        "label": "No grupo",
        "text": "Enviar o acesso à reunião com o lembrete. Depois, compartilhar um áudio de até um minuto e o link para o resumo validado pela diretoria."
      }
    ],
    "tone": "claro",
    "status": [
      "proposta"
    ],
    "layout": "diagrama",
    "links": [],
    "template": 34,
    "n": 26,
    "chapter": "c04",
    "sub": "Exemplos de mensagens no WhatsApp"
  },
  {
    "id": "s20-primeiro-contrato",
    "n": 27,
    "chapter": "c04",
    "kicker": "Proposta 6 de 7",
    "sub": "Mentoria e início de carreira",
    "title": "Meu primeiro contrato de engenharia",
    "blocks": [
      {
        "key": "encontros",
        "kind": "proposta",
        "status": "proposta",
        "text": "Em Salvador e no interior, duplas de veteranos e recém-formados analisam uma vaga fictícia com a equipe jurídica."
      },
      {
        "key": "vaga",
        "kind": "proposta",
        "status": "proposta",
        "text": "Depois da oficina, cada dupla se reencontra em 30 dias. As dúvidas mais frequentes viram um guia na biblioteca, sem identificar os participantes."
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
    "n": 28,
    "chapter": "c04",
    "kicker": "Proposta 7 de 7",
    "sub": "Quintas da Engenharia",
    "title": "Uma pergunta do interior",
    "blocks": [
      {
        "key": "convite",
        "kind": "item",
        "label": "O convite",
        "text": "A cada dois meses, um associado envia uma foto e um áudio de até um minuto sobre um desafio da sua cidade."
      },
      {
        "key": "exemplo",
        "kind": "item",
        "label": "Juazeiro, BA",
        "text": "Como manter o abastecimento de água durante a estiagem?"
      },
      {
        "key": "resposta",
        "kind": "item",
        "label": "Na transmissão",
        "text": "O público envia perguntas e vota. A diretoria responde à mais votada nas Quintas da Engenharia."
      },
      {
        "key": "retorno",
        "kind": "item",
        "label": "Depois do encontro",
        "text": "O grupo recebe a resposta. O site reúne os relatos e as gravações por município em um mapa da Bahia."
      }
    ],
    "links": [],
    "status": [
      "proposta"
    ],
    "layout": "diagrama",
    "tone": "claro",
    "template": 35
  },
  {
    "id": "s16-depois-do-clique",
    "n": 29,
    "chapter": "c04",
    "kicker": "Indicadores",
    "sub": "Acompanhamento em 2027",
    "title": "O que acontece depois do clique?",
    "blocks": [
      {
        "key": "pergunta",
        "kind": "pergunta",
        "text": "Quem assiste ao vídeo abre o artigo, participa da conversa ou procura o sindicato?"
      },
      {
        "key": "medir",
        "kind": "proposta",
        "label": "Como medir",
        "status": "proposta",
        "text": "Usar links diferentes para cada canal. Cruzar acessos à biblioteca e inscrições nos encontros com os registros de atendimento e filiação da secretaria."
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
        "key": "voto",
        "kind": "item",
        "label": "Personagem",
        "text": "Associados que votaram"
      },
      {
        "key": "serie",
        "kind": "item",
        "label": "Engenharia à vista",
        "text": "Vídeos vistos até o fim"
      },
      {
        "key": "biblioteca",
        "kind": "item",
        "label": "Biblioteca",
        "text": "Leituras e artigos indicados"
      },
      {
        "key": "aniversario",
        "kind": "item",
        "label": "90 anos",
        "text": "Horas assistidas por episódio"
      },
      {
        "key": "assembleia",
        "kind": "item",
        "label": "Assembleias",
        "text": "Presença nas reuniões"
      },
      {
        "key": "contrato",
        "kind": "item",
        "label": "Primeiro contrato",
        "text": "Duplas que voltaram à mentoria"
      },
      {
        "key": "interior",
        "kind": "item",
        "label": "Pergunta do interior",
        "text": "Municípios representados"
      }
    ],
    "tone": "claro",
    "status": [
      "decisao"
    ],
    "layout": "diagrama",
    "links": [],
    "template": 31,
    "n": 30,
    "chapter": "c04",
    "sub": "Escolha até três iniciativas"
  },
  {
    "id": "s22-o-que-a-diretoria-decide",
    "n": 31,
    "chapter": "c04",
    "kicker": "Decisões",
    "sub": "Cronograma sugerido",
    "title": "O que definir para cada prioridade",
    "blocks": [
      {
        "key": "jan",
        "kind": "item",
        "label": "Janeiro",
        "value": "Definir os pilotos",
        "status": "decisao",
        "text": "Escolher até três ações, indicar os responsáveis e combinar o que cada equipe vai medir."
      },
      {
        "key": "fev",
        "kind": "item",
        "label": "Fevereiro",
        "value": "Testar com a base",
        "status": "decisao",
        "text": "Apresentar os pilotos a um grupo de associados. Se o personagem for escolhido como prioridade, abrir a votação para toda a base."
      },
      {
        "key": "mar",
        "kind": "item",
        "label": "Março",
        "value": "Revisar os resultados",
        "status": "decisao",
        "text": "Ouvir quem participou e avaliar o que manter, ajustar ou ampliar no trimestre seguinte."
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
