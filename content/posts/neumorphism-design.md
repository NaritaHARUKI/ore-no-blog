---
title: "ニューモフィズムでモダンなUI設計"
date: "2026-03-03"
description: "ニューモフィズム（Neumorphism）デザインの基本原則と、Tailwind CSSでの実装テクニックを紹介します。"
tags: ["デザイン", "CSS", "Web開発"]
---

## ニューモフィズムとは

ニューモフィズム（Neumorphism）は、スキューモフィズムとフラットデザインの中間に位置するデザインスタイルです。柔らかい影を使って、UIが背景から「浮き出ている」ように見せる手法です。

## 基本原則

ニューモフィズムの核心は**2つの影**です：

1. **暗い影（右下）**: 要素の立体感を生む
2. **明るい影（左上）**: 光源からのハイライトを表現

```css
.neu-raised {
  background: #e0e8f0;
  box-shadow:
    6px 6px 12px #c5cdd6,
    -6px -6px 12px #ffffff;
  border-radius: 16px;
}
```

## 凹んだ状態の表現

ボタンの押下状態やインプットフィールドには、`inset` シャドウを使います：

```css
.neu-inset {
  background: #e0e8f0;
  box-shadow:
    inset 4px 4px 8px #c5cdd6,
    inset -4px -4px 8px #ffffff;
  border-radius: 16px;
}
```

## カラーパレットの選び方

ニューモフィズムで重要なのは、**背景色と影の色の関係**です：

- 背景色を基準に、暗い影は **10-15%暗い色**
- 明るい影はほぼ **白（#ffffff）**
- アクセントカラーは彩度を抑えた色がマッチする

このブログでは青みがかった白 `#e0e8f0` を基調にしています。

## アクセシビリティの注意点

ニューモフィズムの課題として、コントラスト比の確保があります：

- テキストは十分に濃い色を使う（`#2c3e50` など）
- ボタンなどのインタラクティブ要素は、ホバー・フォーカス時に明確な変化を付ける
- 影だけに頼らず、必要に応じてボーダーも併用する

## Tailwind CSSでの実装

Tailwind CSS v4 の `@theme` ディレクティブを使えば、デザイントークンとして管理できます：

```css
@theme inline {
  --shadow-neu-raised: 6px 6px 12px #c5cdd6, -6px -6px 12px #ffffff;
  --shadow-neu-inset: inset 4px 4px 8px #c5cdd6, inset -4px -4px 8px #ffffff;
  --radius-neu: 16px;
}
```

これで `shadow-neu-raised` や `rounded-neu` としてユーティリティクラスで使えるようになります。
