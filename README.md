# SENGE-BA | A voz da engenharia na Bahia

Site e PDF da apresentação da Look Assessoria de Comunicação à diretoria do SENGE-BA (reunião de 18/12/2026).
React + TypeScript + Vite, saída estática compatível com Vercel. Sem banco, login ou serviços pagos.

## Comandos

```bash
npm install          # instala as dependências
npm run dev          # servidor de edição em http://localhost:5173/
npm test             # testes da fonte de conteúdo, percursos, rotas e busca
npm run build        # build de produção em dist/
npm run pdf          # gera public/SENGE-BA-2024-2027.pdf a partir de dist/ (#imprimir)
npm run check:pdf    # confere 31 páginas 16 x 9 pol, texto de cada lâmina e links
npm run e2e          # testes no navegador em 1440x900, 1280x720 e 390x844 (capturas em test-results/)
npm run release      # tudo acima em sequência: test, build, pdf, build, check:pdf, e2e
npm run preview      # serve dist/ em http://localhost:4173/
```

`npm run pdf` e `npm run e2e` usam Playwright com Chromium (`require('playwright')`). Em outra máquina, instale com
`npm i -D playwright && npx playwright install chromium`. `check:pdf` precisa de Python 3 com `pypdf`.

## Onde editar

- `src/content/slides.ts`: fonte única das 31 lâminas (id estável, capítulo, título, blocos de texto, dados, fonte, links, status e tipo de composição). Links no texto usam `[rótulo](url)`.
- `src/content/extras.ts`: vídeos do acervo, iniciativas de Prioridades de 2027 e percursos do guia.
- `src/slides/compositions.tsx`: composição visual de cada lâmina. `src/slides/charts.tsx`: gráficos em HTML e CSS.
- `src/styles/`: `base.css` (cores creme, marinho e vermelho; DM Sans, Archivo condensada na capa e IBM Plex Mono nos cabeçalhos), `slides.css` (lâminas 16:9), `app.css` (telas), `print.css` (PDF).

Depois de mudar o conteúdo, rode `npm run release` e publique o PDF novo junto com o site.

## Rotas

`#inicio`, `#guia`, `#sumario` (`?q=termo`), `#s/12`, `#percurso/resultados/8/3`, `#acervo`, `#prioridades`,
`#leitura` (`/12`), `#imprimir` (as 31 lâminas para o PDF).

Teclado na apresentação: setas, S (sumário), F (tela cheia), Z (ampliar), Esc (sair). No celular: deslizar, pinça e leitura vertical.

## Publicar na Vercel

O PDF fica versionado em `public/` e entra no build; a Vercel só roda `npm run build` (ver `vercel.json`).

```bash
npx vercel          # prévia
npx vercel --prod   # produção
```

Ou importe o repositório no painel da Vercel com o preset Vite.

## Arquivos e pendências

- Marca: `public/marca/senge-ba-branca.png` e `senge-ba-cor.png`, recortadas das versões oficiais fornecidas, sem alterar proporções.
- Look Assessoria: `public/marca/look-branca.png` foi recortada da capa de referência em baixa resolução. Troque pelo arquivo oficial (SVG ou PNG grande) com o mesmo nome.
- Ilustrações: `public/ilustracoes/*.jpg`, recortadas das lâminas de referência (01, 04, 06, 09, 12, 18 e 20). São ilustrações, não fotos de associados nem telas históricas. Cada lâmina indica a imagem, o lado e a largura em `image` dentro de `slides.ts`.
- As prévias das campanhas, das coleções e das demais peças de 2027 ficam em `src/slides/Previews.tsx` e `src/styles/previews.css`. As quatro artes de capa dividem o arquivo `public/ilustracoes/colecoes.jpg`. As capas são simulações editoriais e as fichas na lâmina 23 levam aos artigos originais.
- Na lâmina 19, a escolha entre Lia e Caio é uma simulação local. Nenhum voto é enviado ou armazenado. A votação oficial e a biblioteca são propostas para 2027. A ilustração dos dois personagens é um estudo criado com IA.
- Miniaturas do acervo vêm de `i.ytimg.com`; se não carregarem, aparece a alternativa tipográfica.
