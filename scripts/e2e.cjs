/*
 * Testes de ponta a ponta no build de produção (dist/).
 * Uso: npm run build && npm run e2e   (capturas em test-results/)
 */
const fs = require('node:fs');
const path = require('node:path');
const { serve } = require('./serve.cjs');

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  ({ chromium } = require('@playwright/test'));
}

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'test-results');
fs.mkdirSync(OUT, { recursive: true });

let failures = 0;
let passes = 0;
function check(cond, msg) {
  if (cond) {
    passes++;
    console.log('  ok  ', msg);
  } else {
    failures++;
    console.log('  FALHA', msg);
  }
}

const EXPECTED = {
  'entregas/3': [8,9,10,11],
  'entregas/8': [8,9,10,11],
  'redes/8': [2,3,4,5,6,7],
  'resultados/8': [12,13,14,15],
  'projetos-2027/8': [16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],
};

(async () => {
  const server = await serve(path.join(ROOT, 'dist'));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();

  const newPage = async (viewport, extra = {}) => {
    const ctx = await browser.newContext({ viewport, ...extra });
    const page = await ctx.newPage();
    page.errors = [];
    page.on('pageerror', (e) => page.errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error' && !/ytimg|youtube|ERR_|Failed to load resource/.test(m.text())) page.errors.push(m.text());
    });
    // Rede externa (miniaturas e vídeos) fica fora do teste.
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
    return { ctx, page };
  };

  const hash = (page) => page.evaluate(() => location.hash);
  const noHScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);

  /* ───── Desktop 1440 × 900 ───── */
  console.log('\n1440 × 900');
  {
    const { ctx, page } = await newPage({ width: 1440, height: 900 });
    await page.goto(base);
    await page.waitForSelector('.hero-title');
    check((await page.locator('.hero-results dd').allTextContents()).join(',') === '171.097,15.860,5.491', 'métricas na abertura');
    check((await page.locator('.all-results').getAttribute('href')) === '#s/03', 'atalho direto para Instagram');
    for (const t of ['Sumário', 'Versão em texto', 'Baixar PDF']) {
      check((await page.locator('.access-list a', { hasText: t }).count()) === 1, `acesso: ${t}`);
    }
    const qs = await page.locator('.question-list a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    check(qs.length === 0, `atalhos em pergunta: ${qs}`);
    check(await noHScroll(page), 'sem rolagem horizontal');
    await page.screenshot({ path: path.join(OUT, 'inicio-1440.png') });

    for (const [num, title] of [['02','Redes sociais'],['08','Ações'],['12','Resultados'],['16','Planejamento 2027']]) {
      await page.click('.home-chapters > a[href="#s/' + num + '"]');
      check(await page.locator('.chapter-cover .slide-title').innerText() === title, 'capa de ' + title);
      check(await page.locator('.chap-seg.is-current').getAttribute('href') === '#s/' + num, 'navegação de ' + title);
      await page.click('.deck-home');
    }

    // Guia e percurso
    await page.click('text=Iniciar apresentação');
    check(await hash(page) === '#s/01', 'abertura direta');
    await page.goto(base + '#sumario');
    await page.click('text=Escolher percurso');
    check((await hash(page)) === '#guia', 'sumário abre #guia');
    await page.check('input[value="resultados"]');
    const seqTxt = await page.locator('.guide-seq li .toc-n').allTextContents();
    check(seqTxt.map(Number).join(',') === EXPECTED['resultados/8'].join(','), `guia mostra a sequência de Resultados: ${seqTxt}`);
    await page.screenshot({ path: path.join(OUT, 'guia-1440.png') });
    await page.click('button:has-text("Começar o percurso")');
    check((await hash(page)) === '#percurso/resultados/8/1', 'percurso começa na etapa 1');
    check((await page.locator('.trail-steps a').count()) === 4, 'percurso com quatro lâminas');
    await page.keyboard.press('ArrowRight');
    check((await hash(page)) === '#percurso/resultados/8/2', 'seta avança no percurso');
    check((await page.locator('.slide-frame--screen .slide').getAttribute('data-slide')) === '13', 'etapa 2 = lâmina 13');
    check((await page.locator('.trail-count').textContent()).trim() === '2 de 4', 'progresso do percurso 2 de 4');
    await page.screenshot({ path: path.join(OUT, 'percurso-1440.png') });
    await page.goBack();
    check((await hash(page)) === '#percurso/resultados/8/1', 'Voltar do navegador retorna à etapa anterior');
    await page.goForward();
    await page.click('text=Sair do percurso');
    check((await hash(page)) === '#s/13', 'Sair do percurso leva à mesma lâmina na apresentação integral');
    for (const k of Object.keys(EXPECTED)) {
      await page.goto(base + '#percurso/' + k + '/1');
      const steps = await page.locator('.trail-steps a').allTextContents();
      check(steps.map(Number).join(',') === EXPECTED[k].join(','), `percurso ${k}: ${steps.join(' ')}`);
    }
    // Fim do percurso
    await page.goto(base + '#percurso/entregas/3/4');
    await page.click('button:has-text("Concluir percurso")');
    check((await hash(page)) === '#percurso/entregas/3/fim', 'Concluir percurso mostra o fim');
    check((await page.locator('.trail-end a[href="#s/01"]').count()) === 1, 'fim oferece apresentação integral');

    // Apresentação, link direto e recarga
    await page.goto(base + '#s/11');
    await page.waitForSelector('.slide[data-slide="11"]');
    await page.reload();
    check((await page.locator('.stage .slide').getAttribute('data-slide')) === '11', 'recarga mantém #s/11');
    check((await page.locator('.deck-chapter-t').textContent()).includes('Ações'), 'capítulo no topo');
    check((await page.locator('.chap-seg').count()) === 4, 'barra segmentada com quatro capítulos');
    const box = await page.locator('.stage-inner').boundingBox();
    check(box && Math.abs(box.width / box.height - 16 / 9) < 0.02, `lâmina em 16:9 (${box && (box.width / box.height).toFixed(3)})`);
    check(box && box.y >= 0 && box.y + box.height <= 900, 'lâmina inteira visível');
    await page.locator('.stage .slide-img img').evaluate(img => img.decode());
    check(await page.locator('.stage .slide a').evaluateAll(links => links.every(a => getComputedStyle(a).color !== 'rgb(255, 255, 255)')), 'links visíveis no fundo claro');
    await page.screenshot({ path: path.join(OUT, 'lamina11-1440.png') });
    await page.keyboard.press('ArrowRight');
    check((await hash(page)) === '#s/12', 'seta direita avança');
    await page.keyboard.press('ArrowLeft');
    check((await hash(page)) === '#s/11', 'seta esquerda volta');
    await page.click('button:has-text("Próxima")');
    check((await hash(page)) === '#s/12', 'botão Próxima');
    await page.click('button:has-text("Anterior")');
    await page.click('.side-arrow--next');
    check((await hash(page)) === '#s/12', 'seta lateral');
    await page.goBack();
    check((await hash(page)) === '#s/11', 'Voltar do navegador entre lâminas');

    // Teclas S, Z, F, Esc
    await page.keyboard.press('s');
    check(await page.locator('dialog.toc-dialog[open]').isVisible(), 'S abre o sumário');
    await page.keyboard.type('sindicato');
    check((await hash(page)) === '#s/11', 'digitar na busca não dispara atalhos');
    check((await page.locator('dialog .toc-list li').count()) > 0, 'busca dentro do sumário');
    await page.keyboard.press('Escape');
    check(!(await page.locator('dialog.toc-dialog[open]').count()), 'Esc fecha o sumário');
    check((await hash(page)) === '#s/11', 'Esc no sumário não sai da apresentação');
    await page.keyboard.press('z');
    check(await page.locator('.deck.is-zoomed').count(), 'Z amplia');
    await page.keyboard.press('Escape');
    check(!(await page.locator('.deck.is-zoomed').count()), 'Esc desfaz a ampliação');
    await page.keyboard.press('f');
    await page.waitForTimeout(300);
    const fsOn = await page.evaluate(() => !!document.fullscreenElement);
    check(fsOn, 'F entra em tela cheia');
    if (fsOn) {
      await page.keyboard.press('f');
      await page.waitForTimeout(300);
      check(!(await page.evaluate(() => !!document.fullscreenElement)), 'F sai da tela cheia');
    }
    await page.keyboard.press('Escape');
    check((await hash(page)) === '#inicio', 'Esc sai da apresentação para o início');
    check((await page.locator('.hero-resume').textContent()).includes('11'), 'início oferece retomar na lâmina 11');

    await page.click('.all-results');
    check((await page.locator('.metrics-grid dd').count()) === 6, 'painel com seis indicadores');
    await page.goto(base + '#s/13');
    check((await page.locator('.results-table tbody tr').count()) === 5, 'cinco comparações entre anos');
    await page.goto(base + '#s/05');
    check((await page.locator('.monthly strong').count()) === 11, 'gráfico com 11 meses');
    await page.goto(base + '#s/31');
    await page.click('.deck-nav a[href="#s/12"]');
    check((await hash(page)) === '#s/12', 'fim permite rever resultados');

    // Lâminas interativas
    await page.goto(base + '#s/11');
    await page.waitForSelector('.stage .slide[data-slide="11"]');
    check(await page.locator('.stage .state--antes').isVisible(), 'lâmina 11 mostra o diagnóstico de 2024');
    check(await page.locator('.stage .state--depois').isVisible(), 'lâmina 11 mostra a página depois da atualização');
    check(await page.locator('.stage .slide-img img').evaluate((i) => i.complete && i.naturalWidth > 0), 'lâmina 11 carrega a ilustração');
    await page.goto(base + '#s/10');
    const counts = await page.locator('.stage .count-n').allTextContents();
    check(counts.join(',') === '8,2', `lâmina 10: ações atuais (${counts})`);
    check((await page.locator('.stage .count--entregue, .stage .count--em-andamento, .stage .count--prevista').count()) === 2, 'lâmina 10 separa os dois grupos');
    await page.goto(base + '#s/07');
    const t12 = await page.locator('.stage .slide').innerText();
    check(t12.includes('746') && t12.includes('1.020') && !/%/.test(t12), 'lâmina 07: 746 e 1.020 sem taxa de crescimento');

    await page.goto(base + '#s/08');
    await page.click('.context-action');
    check(await hash(page) === '#s/19', 'capítulo de ações leva às novas propostas');
    const options = page.locator('.stage .candidate');
    check(await options.count() === 2, 'dois personagens na prévia');
    await page.locator('.stage .portrait img').first().evaluate(img => img.decode());
    await options.first().click();
    check(await options.first().getAttribute('aria-pressed') === 'true', 'simula a escolha de Lia');
    await options.last().click();
    check(await options.first().getAttribute('aria-pressed') === 'false' && await options.last().getAttribute('aria-pressed') === 'true', 'altera a simulação para Caio');
    await page.screenshot({path:path.join(OUT,'previa-voto.png')});
    await page.reload();
    await page.waitForSelector('.stage .candidate');
    check(await page.locator('.stage .candidate[aria-pressed=true]').count() === 0, 'simulação descartada na recarga');
    for (const [n, selector, count] of [
      [18, '.post-art', 3], [21, '.sample-reel', 1], [22, '.bookcase .edition', 4],
      [23, '.paper-image', 2], [24, '.premiere', 1], [26, '.bulletins > div', 2], [28, '.local-story', 1],
    ]) {
      await page.goto(base + '#s/' + n);
      await page.waitForSelector('.stage .slide[data-slide="' + n + '"]');
      check(await page.locator('.stage ' + selector).count() === count, 'exemplos na lâmina ' + n);
      await page.locator('.stage .samples img').evaluateAll(images => Promise.all(images.map(img => img.decode())));
      const fits = await page.locator('.stage .samples').evaluate(el => {
        const bounds = el.getBoundingClientRect();
        return Array.from(el.children).every(c => c.getBoundingClientRect().bottom <= bounds.bottom + 1);
      });
      check(fits, 'exemplos dentro da área útil na lâmina ' + n);
      await page.screenshot({path:path.join(OUT,'exemplo-' + n + '.png')});
    }
    await page.goto(base + '#s/22');
    await page.locator('.stage .edition-trigger').first().click();
    const viewer = page.locator('.edition-dialog[open]');
    check(await viewer.getByRole('link').count() === 1, 'primeira capa com artigo');
    await page.screenshot({path:path.join(OUT,'livro.png')});
    await page.keyboard.press('ArrowRight');
    check((await viewer.innerText()).includes('Boaventura'), 'seta muda só a capa');
    await viewer.locator('button').last().click();
    check(await viewer.getByRole('link').count() === 0, 'pauta futura sem artigo atribuído');
    await page.keyboard.press('Escape');
    check(await viewer.count() === 0 && await hash(page) === '#s/22', 'fechar a capa mantém a biblioteca');
    await page.goto(base + '#s/23');
    check(await page.locator('.stage .paper a').count() === 2, 'duas publicações na biblioteca');
    await page.screenshot({path:path.join(OUT,'acervo-artigos.png')});

    // Sumário e busca sem acento
    await page.goto(base + '#sumario');
    check((await page.locator('.toc-list li').count()) === 31, 'sumário lista 31 lâminas');
    await page.fill('input[type="search"]', 'politecnica');
    const hits = await page.locator('.toc-list a .toc-n').allTextContents();
    check(hits.includes('07'), `busca ignora acentos (politecnica → ${hits})`);
    check((await page.locator('.toc-snippet mark').count()) > 0, 'trecho com destaque');
    await page.reload();
    check((await page.inputValue('input[type="search"]')) === 'politecnica', 'busca mantida na recarga');
    await page.fill('input[type="search"]', 'zzqxw');
    check(await page.locator('.toc-empty').isVisible(), 'estado vazio da busca');
    await page.click('.toc-empty button:has-text("Limpar busca")');
    check((await page.locator('.toc-list li').count()) === 31, 'limpar busca restaura o sumário');
    await page.fill('input[type="search"]', 'ASSEMBLEIA');
    const hitsA = await page.locator('.toc-list a .toc-n').allTextContents();
    check(hitsA.includes('10'), 'busca sem diferenciar maiúsculas');
    await page.screenshot({ path: path.join(OUT, 'sumario-1440.png') });

    // Acervo
    await page.goto(base + '#acervo');
    check((await page.locator('.video').count()) === 6, 'acervo com seis vídeos');
    check((await page.locator('iframe').count()) === 0, 'nenhum vídeo carregado antes do clique');
    const yt = await page.locator('.video-links a', { hasText: 'Abrir no YouTube' }).evaluateAll((els) => els.map((e) => e.href));
    check(yt.length === 6 && yt.every((h) => h.startsWith('https://www.youtube.com/watch?v=')), 'seis links Abrir no YouTube');
    await page.waitForTimeout(300);
    check((await page.locator('.video-fallback').count()) === 6, 'alternativa tipográfica quando a miniatura não carrega');
    await page.screenshot({ path: path.join(OUT, 'acervo-1440.png') });
    await page.locator('.video-load').first().click();
    const src = await page.locator('iframe').first().getAttribute('src');
    check(src && src.includes('youtube-nocookie.com/embed/') && !src.includes('autoplay'), 'vídeo carregado só após clique, sem reprodução automática');

    // Prioridades
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: base });
    await page.goto(base + '#prioridades');
    const opts = page.locator('.prio-opt input');
    await opts.nth(0).check();
    await opts.nth(2).check();
    await opts.nth(3).check();
    check(await opts.nth(1).isDisabled(), 'no máximo três iniciativas');
    await page.locator('.prio-order button[aria-label^="Subir"]').nth(2).click();
    const order = await page.locator('.prio-order-t').allTextContents();
    check(order[1] === '90 anos em nove histórias', `ordenar a seleção (${order.join(' | ')})`);
    await page.click('button:has-text("Copiar resumo")');
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    check(clip.includes('1. Personagem do SENGE-BA') && clip.includes('Biblioteca de Engenharia') && clip.includes('Próximos passos'), 'resumo copiado com próximos passos');
    check(!/aprovad|votação coletiva|enviad/i.test(clip), 'resumo não indica aprovação, votação ou envio');
    await page.reload();
    check((await page.locator('.prio-order li').count()) === 3, 'seleção salva no navegador');
    await page.screenshot({ path: path.join(OUT, 'prioridades-1440.png') });
    await page.click('button:has-text("Limpar seleção")');
    await page.reload();
    check((await page.locator('.prio-order li').count()) === 0, 'limpar seleção');

    // PDF servido
    await page.goto(base);
    const href = await page.locator('.access-list a', { hasText: 'Baixar PDF' }).getAttribute('href');
    const resp = await page.request.get(new URL(href, base).toString());
    const body = await resp.body();
    check(resp.ok() && body.subarray(0, 5).toString() === '%PDF-', `Baixar PDF serve um PDF real (${Math.round(body.length / 1024)} KB)`);
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('.access-list a:has-text("Baixar PDF")')]);
    check(dl.suggestedFilename() === 'SENGE-BA-2024-2027.pdf', `download com nome ${dl.suggestedFilename()}`);

    // Rótulos acessíveis
    const unnamed = await page.evaluate(async () => {
      const out = [];
      for (const h of ['#inicio', '#s/10', '#s/08', '#acervo', '#prioridades', '#guia']) {
        location.hash = h;
        await new Promise((r) => setTimeout(r, 150));
        document.querySelectorAll('button, a[href], input').forEach((el) => {
          const name = (el.getAttribute('aria-label') || el.textContent || el.labels?.[0]?.textContent || '').trim();
          if (!name) out.push(`${h} ${el.outerHTML.slice(0, 80)}`);
        });
      }
      return out;
    });
    check(unnamed.length === 0, `controles com nome acessível ${unnamed.join(' ; ')}`);
    check(page.errors.length === 0, `sem erros de console ${page.errors.join(' ; ')}`);
    await ctx.close();
  }

  /* ───── 1280 × 720 ───── */
  console.log('\n1280 × 720');
  {
    const { ctx, page } = await newPage({ width: 1280, height: 720 });
    await page.goto(base);
    check(await noHScroll(page), 'início sem rolagem horizontal');
    await page.screenshot({ path: path.join(OUT, 'inicio-1280.png') });
    for (const n of Array.from({length:31}, (_,i)=>String(i+1).padStart(2,'0'))) {
      await page.goto(base + '#s/' + n);
      await page.waitForSelector(`.stage .slide[data-slide="${Number(n)}"]`);
      const box = await page.locator('.stage-inner').boundingBox();
      check(box.y >= 0 && box.y + box.height <= 720 && box.x >= 0 && box.x + box.width <= 1280, `lâmina ${n} cabe em 1280 × 720`);
      const ctrls = await page.locator('.deck-bottom').boundingBox();
      check(ctrls.y + ctrls.height <= 720, `controles visíveis na lâmina ${n}`);
    }
    await page.screenshot({ path: path.join(OUT, 'lamina31-1280.png') });
    await page.keyboard.press('Tab');
    const focusVisible = await page.evaluate(() => {
      const el = document.activeElement;
      const cs = getComputedStyle(el);
      return el !== document.body && (cs.outlineStyle !== 'none' || cs.boxShadow !== 'none');
    });
    check(focusVisible, 'foco visível com teclado');
    check(page.errors.length === 0, `sem erros de console ${page.errors.join(' ; ')}`);
    await ctx.close();
  }

  /* ───── Celular 390 × 844 ───── */
  console.log('\n390 × 844');
  {
    const { ctx, page } = await newPage({ width: 390, height: 844 }, { hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
    await page.goto(base);
    check(await noHScroll(page), 'início sem rolagem horizontal');
    await page.screenshot({ path: path.join(OUT, 'inicio-390.png'), fullPage: true });
    await page.goto(base + '#s/19');
    await page.locator('.deck-reading .candidate').first().click();
    check(await page.locator('.stage .candidate').first().getAttribute('aria-pressed') === 'true', 'prévia sincronizada no celular');
    check(await noHScroll(page), 'personagens sem rolagem horizontal no celular');
    await page.screenshot({path:path.join(OUT,'voto-mobile.png'),fullPage:true});
    for (const n of [18,21,22,23,24,26,28]) {
      await page.goto(base + '#s/' + n);
      await page.waitForSelector('.deck-reading .samples-reading');
      check(await noHScroll(page), 'simulação sem corte no celular na lâmina ' + n);
      await page.screenshot({path:path.join(OUT,'exemplo-mobile-' + n + '.png'),fullPage:true});
      if (n === 22) {
        await page.locator('.deck-reading .edition-trigger').last().click();
        const modal = page.locator('.edition-dialog[open]');
        check((await modal.innerText()).includes('estiagem'), 'ampliar a quarta capa no celular');
        await page.screenshot({path:path.join(OUT,'livro-mobile.png')});
        await modal.getByText('Fechar').click();
      }
    }
    await page.goto(base + '#s/10');
    await page.waitForSelector('.stage .slide[data-slide="10"]');
    check(await noHScroll(page), 'apresentação sem rolagem horizontal');
    check(await page.locator('.deck-reading .reading-title').isVisible(), 'texto real da lâmina abaixo do palco');
    const vp = await page.evaluate(() => document.querySelector('meta[name=viewport]').content);
    check(!/user-scalable=no|maximum-scale=1/.test(vp), 'zoom de pinça permitido');
    await page.screenshot({ path: path.join(OUT, 'lamina10-390.png'), fullPage: true });
    // Deslizar para a esquerda avança
    const b = await page.locator('.stage').boundingBox();
    const cdp = await ctx.newCDPSession(page);
    const y = b.y + b.height / 2;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 330, y }] });
    for (const x of [280, 200, 120]) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(200);
    check((await hash(page)) === '#s/11', 'deslizar avança para a lâmina 11');
    await page.click('.deck-tools a:has-text("Leitura")');
    check((await hash(page)) === '#leitura/11', 'alternar para leitura vertical');
    check((await page.locator('.reading-slide').count()) === 31, 'leitura com as 31 lâminas em texto');
    await page.screenshot({ path: path.join(OUT, 'leitura-390.png') });
    for (const h of ['#guia', '#sumario', '#acervo', '#prioridades']) {
      await page.goto(base + h);
      check(await noHScroll(page), `${h} sem rolagem horizontal`);
    }
    await page.goto(base + '#prioridades');
    await page.screenshot({ path: path.join(OUT, 'prioridades-390.png'), fullPage: true });
    check(page.errors.length === 0, `sem erros de console ${page.errors.join(' ; ')}`);
    await ctx.close();
  }

  /* ───── Redução de movimento ───── */
  {
    const { ctx, page } = await newPage({ width: 1280, height: 720 }, { reducedMotion: 'reduce' });
    await page.goto(base + '#');
    await page.waitForSelector('.all-results');
    const dur = await page.evaluate(() => getComputedStyle(document.querySelector('.all-results')).transitionDuration);
    check(parseFloat(dur) < 0.01, `transições desativadas com redução de movimento (${dur})`);
    await ctx.close();
  }

  await browser.close();
  server.close();
  console.log(`\n${passes} verificações aprovadas, ${failures} falhas. Capturas em test-results/`);
  process.exit(failures ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
