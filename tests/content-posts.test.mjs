import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

test('TanStack Source draft includes the firsthand experience and screenshots', () => {
  const path = 'content/posts/tanstack-source.md'
  assert.equal(existsSync(path), true, `${path} should exist`)
  const content = readFileSync(path, 'utf8')
  assert.match(content, /^---\ntitle:/)
  assert.match(content, /## 触ってみた感想/)

  for (const detail of [
    'No AI left this month',
    '10ドル分のクレジット',
    'The auto-pr agent is off',
    'Automation → SOFTWARE FACTORY → Agents',
    '記事ファイルが存在しない',
    '再現テスト',
    '記事ファイルとテストが追加',
    '$0.0021',
    '$0.0034',
    '1円未満',
    '実際に自分の口調における特徴をスキル化して、更新させてみました',
    'https://source.tanstack.com/skills/NaritaHARUKI/blog-voice',
  ]) {
    assert.ok(content.includes(detail), `draft should include: ${detail}`)
  }

  const screenshots = [
    '01-issue.png',
    '02-run-agents.png',
    '03-investigation-running.png',
    '04-factory-runs-cost.png',
    '05-blog-voice-skill.png',
  ]
  for (const screenshot of screenshots) {
    assert.match(content, new RegExp(`!\\[[^\\]]+\\]\\([^\\n]*${screenshot}\\)`))
  }
  assert.doesNotMatch(content, /ここに実体験/)

  const summary = content.split('## まとめ\n')[1]
  assert.ok(summary, 'draft should include the summary section')
  assert.match(
    summary,
    /!\[outer loopとinner loopの構成図\]\(\/images\/tanstack-source\/06-loops\.png\)/,
  )
  assert.ok(
    summary.includes(
      '*今回の構成。設計は賢いモデル、実装はTanStack Sourceの[inner loop]{実装の細かい往復（調査→実装→レビュー→修正）のこと。outer loopは、設計と全体の判断を回す外側の輪。自分は設計だけやって、内側は工場に任せたい。}、全体はMuseとのouter loopで回しました。*',
    ),
    'summary should caption the outer-loop and inner-loop diagram',
  )
  for (const detail of [
    '最近流行りの「ソフトウェアファクトリー」',
    'SlackからGitHubへ行ってレビューして、また直して、、',
    '自分はそのラインの整備をするだけでいい',
    'gpt-6-lunaで十分かな',
    'MuseやGrok Botなど',
    'サクッとソフトウェアファクトリーを作って',
    'せっかちな人',
    'には非常におすすめだなーと思いました！',
  ]) {
    assert.ok(summary.includes(detail), `summary should include: ${detail}`)
  }
})

test('Muse safety article includes its safety model and remaining risks', () => {
  const path = 'content/posts/muse-safety.md'
  assert.equal(existsSync(path), true, `${path} should exist`)
  const content = readFileSync(path, 'utf8')

  assert.match(content, /^---\ntitle: "Museは本当に安全なのか理解してみた"\ndate: "2026-12-30"/)
  assert.match(content, /tags: \["開発ツール", "AI"\]/)
  for (const detail of [
    '## 1. 専用VMと隔離セル',
    '## 2. Sentinelという番人',
    '## 3. 代理トークン',
    '## 4. 汚染追跡',
    '## 5. 支払いと受信側のフィルタ',
    '## 6. それでも残る穴',
    'TanStack Sourceのプレースホルダ方式',
    '2026年11月',
    'NebuSec',
    '最大30万ドル',
    '最大13万ドル',
    'Marketplaceで「常時許可」',
    'https://muse.ai/blog/security-and-safety-for-ai-agents-our-approach-with-muse',
  ]) {
    assert.ok(content.includes(detail), `article should include: ${detail}`)
  }
})

test('Muse safety article includes the six requested memo annotations', () => {
  const article = readFileSync('content/posts/muse-safety.md', 'utf8')
  const annotations = [
    ['ランタイムセル', 'エージェントが閉じ込められている部屋みたいなもの。ここから外の仕組みは書き換えられない。'],
    ['Sentinel', '外へ出る操作を全部チェックする番人。許可・拒否・確認の3択を決める。'],
    ['代理トークン', '本物のAPIキーの代わりに渡される、使い道が限定された偽物。外向き通信の瞬間だけ本物に差し替わる。'],
    ['eBPF', 'Linuxカーネルの中で、小さなプログラムを安全に動かす仕組み。通信を横から見て止める、門番みたいなやつ。'],
    ['汚染追跡', 'ユーザーデータを読んだプロセスに印を付けて、自動許可を取り上げる仕組み。プロンプトで説得されても印は消えない。'],
    ['承認カード', 'パーカーを買ったときに出たやつ。上限額を超える請求は仕組み上できない。'],
  ]

  for (const [term, note] of annotations) {
    assert.ok(article.includes(`[${term}]{${note}}`), `${term} should include its requested note`)
  }
})

test('handwritten memo renderer provides accessible triggers and a popup', () => {
  const renderer = readFileSync('src/lib/posts.ts', 'utf8')
  const component = readFileSync('src/components/MemoContent.tsx', 'utf8')
  const styles = readFileSync('src/app/globals.css', 'utf8')

  assert.match(renderer, /rehypeHandwrittenMemos/)
  assert.match(renderer, /aria-expanded/)
  assert.match(component, /role="dialog"/)
  assert.match(component, /Escape/)
  assert.match(styles, /\.handwritten-memo-trigger/)
  assert.match(styles, /\.handwritten-memo-popup/)
})
