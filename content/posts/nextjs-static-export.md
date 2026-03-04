---
title: "Next.js 15の静的エクスポートで爆速ブログを作る"
date: "2026-03-02"
description: "Next.js 15のApp Routerと静的エクスポート機能を使って、高速で軽量なブログを構築する方法を解説します。"
tags: ["Next.js", "React", "Web開発"]
---

## Next.js の静的エクスポートとは

Next.js の `output: 'export'` 設定を使うと、ビルド時に全ページを静的なHTMLファイルとして出力できます。サーバーが不要なので、GitHub PagesやCloudflare Pagesなど、任意の静的ホスティングにデプロイ可能です。

## 設定方法

`next.config.ts` に以下を追加するだけです：

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

`images.unoptimized` は、Next.jsの画像最適化APIがサーバーレス関数を必要とするため、静的エクスポート時には無効化する必要があります。

## 動的ルートの扱い

ブログ記事のような動的ルート（`/blog/[slug]`）では、`generateStaticParams` を使ってビルド時にすべてのパスを生成します：

```typescript
export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}
```

これにより、各記事ページがビルド時に静的HTMLとして生成されます。

## パフォーマンスの恩恵

静的エクスポートの主なメリット：

| 項目 | SSR | 静的エクスポート |
|------|-----|-----------------|
| TTFB | サーバー処理時間に依存 | CDNから即座に配信 |
| ホスティング費用 | サーバー費用が必要 | ほぼ無料 |
| スケーラビリティ | サーバー増設が必要 | CDNが自動スケール |
| セキュリティ | 攻撃対象面が広い | 静的ファイルのみ |

## まとめ

コンテンツが頻繁に変わらないブログには、静的エクスポートが最適解です。ビルド時にすべてのページが生成されるため、表示速度が極めて速く、ホスティングコストもほぼゼロにできます。
