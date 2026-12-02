"""작업공간 catalog-build/catalog_data.py → src/data/catalog.gen.ts (native campus)

웹에 나가는 칸만 옮긴다. 교안 상태·원본·근거·비고는 내부용이라 넣지 않는다 (2026-10-30).
실행: npm run catalog
"""
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', 'catalog-build'))
import catalog_data as c  # noqa: E402

OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'catalog.gen.ts')

TRACKS = ['기초', '에이전트 기본기', '멀티에이전트·자동화', 'Agent SDK', 'RAG', 'LLM Wiki·지식',
          '데이터·분석', '업무 도구 만들기', '오피스', '디자인·콘텐츠', '프로젝트', '조직·리더']

# 진행 방식 — 제안서 시간표 색 구분용. 나머지는 실습
MODE = {
    'genai-basics': 'lecture', 'ai-policy': 'lecture', 'rag-concepts': 'lecture', 'llm-wiki-concepts': 'lecture',
    'leader-ai': 'lecture', 'multi-agent-design': 'lecture',
    'task-discovery': 'workshop', 'ax-diagnosis': 'workshop', 'ai-champion': 'workshop', 'project-planning': 'workshop',
    'project-planning-coaching': 'coaching', 'build-lab': 'coaching',
    'demo': 'presentation', 'roi-report': 'presentation',
}

rows = []
ids = set()
for m in c.M:
    (mid, track, title, hours, level, learn, practice, output, req, rec, ov, tags, _status, _src, prep, rep, _note) = m
    assert track in TRACKS, track
    assert isinstance(hours, int) and hours >= 1, mid
    ids.add(mid)
    row = {
        'id': mid, 'track': track, 'title': title, 'hours': hours, 'level': level, 'mode': MODE.get(mid, 'practice'),
        'learn': learn, 'practice': practice, 'output': output,
        'requires': req, 'recommends': rec, 'overlaps': ov, 'tags': tags,
    }
    if prep:
        row['prep'] = prep
    if rep == 'Y':
        row['repeatable'] = True
    rows.append(row)

for r in rows:
    for k in ('requires', 'recommends', 'overlaps'):
        for x in r[k]:
            assert x in ids, (r['id'], k, x)

body = ',\n'.join('  ' + json.dumps(r, ensure_ascii=False) for r in rows)
ts = f'''/* 생성 파일 — 손으로 고치지 않는다.
 * 원본: 작업공간 catalog-build/catalog_data.py (교안 상태·근거 같은 내부 칸은 거기에만 있다)
 * 다시 만들기: npm run catalog
 */
import type {{ CatalogModule }} from './catalog'

export const TRACKS = {json.dumps(TRACKS, ensure_ascii=False)} as const

export const CATALOG: CatalogModule[] = [
{body},
]
'''
with open(OUT, 'w') as f:
    f.write(ts)
print(f'{len(rows)} modules → {os.path.relpath(OUT)}')
