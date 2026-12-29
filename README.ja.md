<img src="assets/banner.svg" alt="CNCF Atlas: CNCF の全プロジェクトを 1 枚の路線図に" width="100%" />

# CNCF Atlas

[![CI](https://img.shields.io/github/actions/workflow/status/kanywst/cncf-atlas/ci.yml?style=flat-square&label=CI)](https://github.com/kanywst/cncf-atlas/actions/workflows/ci.yml)

CNCF Atlas は、CNCF のプロジェクトを解説するサイト。それぞれが何で、どう動き、どんなときに使うものかを書いている。

**サイト: <https://kanywst.github.io/cncf-atlas/ja/>**（英語版は [/](https://kanywst.github.io/cncf-atlas/)）· [English README](./README.md)

Graduated と Incubating の全プロジェクト、および一部の Sandbox プロジェクトには、特定のコミットのソースを読んで書いた詳しい解説がある。残りの Sandbox は、一行の説明とリポジトリへのリンクだけのカードとして載せている。

解説はどれも次の 6 セクションで構成する。

| セクション | 内容 |
| --- | --- |
| Overview | 何なのか、いつ使うのか、主な事実 |
| History | どのように生まれたか |
| Architecture | コンポーネントと、リクエストの流れ |
| Adoption & Ecosystem | 誰が使っているか（出典付き）、関連プロジェクト、代替 |
| Internals | 重要なコードパス。ソースからの引用付き |
| Getting Started | インストールして最初の構成を動かす手順 |

間違いを見つけたら [issue](https://github.com/kanywst/cncf-atlas/issues) へ。出典のリンクがあると助かる。

## ローカルで動かす

```bash
npm install
npm run docs:dev      # http://localhost:5173
npm run docs:build    # docs/.vitepress/dist へ本番ビルド
npm test              # カタログレジストリとファイルの整合チェック
```

## プロジェクトを追加する

1. upstream を clone してコミットを固定し、メモと出典を `research/<tool>/` に集める。
2. `templates/tool-doc/` の雛形を使って 6 セクションを英語と日本語で書き、`docs/.vitepress/tools.ts` にプロジェクトを登録する。サイドバーとカタログはこのファイルから作られる。

```text
docs/                      VitePress サイト
  .vitepress/
    config.ts              i18n（英語ルート + 日本語）、サイドバーは tools.ts から生成
    tools.ts               カタログレジストリ
    theme/                 カスタムテーマ: カタログカード、ブランド CSS
  index.md                 英語ホーム
  tools/<slug>/            英語ディープダイブ（6 ページ）
  ja/                      日本語ミラー
templates/tool-doc/        writer がコピーする英日のセクション雛形
research/<tool>/           プロジェクトごとの作業領域（メモ・出典; src/ は gitignore）
scripts/check-tools.mjs    CI チェック: 各カタログ項目に全ページが揃っているか
```

## ライセンス

[MIT](./LICENSE)
