"""Confere o PDF: 31 páginas de 16 x 9 pol, texto de cada lâmina, links e cabeçalho %PDF."""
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
if n != 31:
    problems.append(f'{n} páginas (esperado 31)')

def norm(s):
    s = unicodedata.normalize('NFKC', s)
    return re.sub(r'\s+', ' ', s).strip()

# título, número de página e um dado essencial de cada lâmina
expect = {
    1: ['A voz da engenharia', '18 dez 2026', 'propostas para 2027'],
    2: ['Redes sociais', 'YouTube'],
    3: ['171.097', '15.860', '5.491', '5.271', '1.200', '3.982'],
    4: ['4.405', '4.547', '4.875', '5.271', '866', '19,7%'],
    5: ['13.535', '85%', '5.071', '4.156', '4.308', '2.325'],
    6: ['808', '720', '801', '94', '106', '108', '12.152', '15.492', '16.644', '1.152'],
    7: ['746', '1.020', 'Rubens Paiva'],
    8: ['Ações', 'eventos'],
    9: ['Feijoada de Yemanjá', 'FEN', '21.661', '1.786'],
    10: ['Concluídas', 'Em andamento', 'Zeentech'],
    11: ['página inicial', 'Diagnóstico de 2024', 'Depois da atualização', 'Área do Associado'],
    12: ['Resultados', 'participação'],
    13: ['409', '8,4%', '18.020', '15.860', '12,0%', '5.491', '85,2%'],
    14: ['188.796', '2.205', '4.282', '241.625', '38.109'],
    15: ['Instagram', 'YouTube', 'serviços'],
    16: ['Planejamento', '2027'],
    17: ['Um benefício por semana', 'Escuta da Engenharia', 'Trilha prática do associado'],
    18: ['orientação jurídica', 'deve debater', 'Área do Associado'],
    19: ['Lia', 'Caio', 'associados'],
    20: ['sete dias', 'voto', 'Área do Associado'],
    21: ['Engenharia à vista', 'IA', 'energia eólica'],
    22: ['Biblioteca', 'Curadoria', 'Drenagem urbana', 'Pavimentos permeáveis', 'Energia eólica', 'Água no semiárido'],
    23: ['drenagem', 'Barros', 'Carelli', 'Clube de leitura'],
    24: ['90 anos', '27 de setembro de 2027', 'janeiro a setembro'],
    25: ['piso profissional', 'Rubens Paiva'],
    26: ['assembleia', 'lembrete', 'Simulação', 'outra rodada'],
    27: ['Meu primeiro contrato', 'Salvador', 'interior', '30 dias'],
    28: ['Quintas da Engenharia', 'abastecimento de água', 'mapa da Bahia'],
    29: ['depois do clique', 'secretaria'],
    30: ['iniciativas', 'interior', 'Biblioteca', 'Personagem'],
    31: ['cada prioridade', 'prazo'],
}
banned = ['Os primeiros meses de trabalho', 'pedidos pelo WhatsApp', '—', '–', '“', '”', 'Notas de apoio', 'vercel', 'Atue como']
for i, page in enumerate(r.pages, start=1):
    w = float(page.mediabox.width) / 72
    h = float(page.mediabox.height) / 72
    if abs(w - 16) > 0.01 or abs(h - 9) > 0.01:
        problems.append(f'página {i}: {w:.2f} x {h:.2f} pol')
    text = norm(page.extract_text() or '')
    if f'{i:02d} / 31' not in text and i != 1:
        problems.append(f'página {i}: número "{i:02d} / 31" ausente')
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
if len(set(u for pg, u in links if pg == 23)) < 2:
    problems.append('Esperados dois artigos clicáveis na página 23')
if problems:
    print('PROBLEMAS:')
    for p in problems:
        print(' -', p)
    sys.exit(1)
print('OK: texto das 31 lâminas conferido.')
