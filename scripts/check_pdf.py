"""Confere o PDF: 22 páginas de 16 x 9 pol, texto de cada lâmina, links e cabeçalho %PDF."""
import re
import sys
import unicodedata
from pypdf import PdfReader

path = sys.argv[1] if len(sys.argv) > 1 else 'public/SENGE-BA-2024-2027.pdf'
with open(path, 'rb') as f:
    head = f.read(5)
assert head == b'%PDF-', f'não é PDF: {head!r}'

r = PdfReader(path)
n = len(r.pages)
problems = []
if n != 22:
    problems.append(f'{n} páginas (esperado 22)')

def norm(s):
    s = unicodedata.normalize('NFKC', s)
    return re.sub(r'\s+', ' ', s).strip()

# título, número de página e um dado essencial de cada lâmina
expect = {
    1: ['A voz da engenharia', '18 dez 2026', 'propostas para 2027'],
    2: ['Onde buscar orientação', 'seção Jurídico', 'Para 2027'],
    3: ['114', '192', '51', '25', '12'],
    4: ['Feijoada de Yemanjá', 'FEN'],
    5: ['Quem conta a história', 'Busca no Google'],
    6: ['página inicial', 'Diagnóstico de 2024', 'Depois da atualização', 'Área do Associado'],
    7: ['14 nov', '19 nov', '5 dias de intervalo', 'Proposta para 2027'],
    8: ['8', 'Concluídas', 'Em andamento', 'Previstas', '13 de novembro de 2026'],
    9: ['124', '3.136', '288,3', '70'],
    10: ['Março de 2025', 'Junho de 2025', 'Dezembro de 2025', '566', 'fev.'],
    11: ['808', '720', '801', '94', '106', '108', '12.152', '15.492', '16.644', '1.152'],
    12: ['746', '1.020', 'Rubens Paiva'],
    13: ['4.405', '4.547', '4.875', '5.271', '866', '19,7%'],
    14: ['21.661', '4.282', '1.786', '241.625'],
    15: ['409', '8,4%', '18.020', '15.860', '12%', '13.535', '85%'],
    16: ['depois do clique', 'secretaria'],
    17: ['90 anos', '27 de setembro de 2027', 'janeiro a setembro'],
    18: ['piso profissional', 'Rubens Paiva'],
    19: ['Um benefício por semana', 'Escuta da Engenharia', 'Trilha prática do associado'],
    20: ['Meu primeiro contrato', 'Salvador', 'interior'],
    21: ['Quintas da Engenharia', 'saneamento'],
    22: ['O que a diretoria precisa decidir', 'Janeiro', 'Fevereiro', 'Março'],
}
banned = ['—', '–', '“', '”', 'Notas de apoio', 'vercel', 'Atue como']
for i, page in enumerate(r.pages, start=1):
    w = float(page.mediabox.width) / 72
    h = float(page.mediabox.height) / 72
    if abs(w - 16) > 0.01 or abs(h - 9) > 0.01:
        problems.append(f'página {i}: {w:.2f} x {h:.2f} pol')
    text = norm(page.extract_text() or '')
    if f'{i:02d} / 22' not in text and i != 1:
        problems.append(f'página {i}: número "{i:02d} / 22" ausente')
    for e in expect.get(i, []):
        squeezed = text.replace(' ', '').casefold()
        if e.casefold() not in text.casefold() and e.replace(' ', '').casefold() not in squeezed:
            problems.append(f'página {i}: texto "{e}" ausente')
    for b in banned:
        if b in text:
            problems.append(f'página {i}: contém "{b}"')

links = []
for i, page in enumerate(r.pages, start=1):
    for a in page.get('/Annots') or []:
        a = a.get_object()
        uri = a.get('/A', {}).get('/URI')
        if uri:
            links.append((i, uri))

print(f'{path}: {n} páginas de 16 x 9 pol, {len(links)} links clicáveis')
for i, u in links:
    print(f'  p{i:02d} {u}')
if problems:
    print('PROBLEMAS:')
    for p in problems:
        print(' -', p)
    sys.exit(1)
print('OK: texto das 22 lâminas conferido.')
