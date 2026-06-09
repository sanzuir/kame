# 📖 English Reader — 英単語 読む・引く・覚える・テスト

英語の長文を貼り付けて、わからない単語をクリックすると `english-dictionary` を元にした解説（発音記号・音声・定義・例文）が表示されます。「覚えなきゃ！」に登録した単語を蓄積し、フラッシュカードでテストできます。

## 使い方

1. `index.html` をブラウザで開く（ダブルクリックでOK）。
2. **リーダー**タブに英文を貼り付けて「解析する」。
3. 本文の単語をクリック → 右側に解説。「★ 覚えなきゃ！に登録」で単語帳に追加。
4. **単語帳**タブで登録済みの単語を一覧・検索・削除・エクスポート。
5. **テスト**タブでフラッシュカード（英→意味 / 意味→英）。「覚えた！」「もう一度」で復習。間違えたカードは最後に再出題されます。

> 登録データはブラウザの localStorage に保存されます（同じブラウザ・同じファイルパスで保持）。

## 辞書のしくみ

- 同梱の `dictionary.js`（`english-dictionary` MCP から取得したデータ）をまず参照します。スキーマは MCP `lookup_word` の返り値と同一です。
- 同梱辞書に無い単語は、自動で [Wiktionary API](https://en.wiktionary.org/) にフォールバックして引きます（要インターネット接続）。活用形（例: immigrants → immigrant）は基本形を自動で辿ります。
  - ※ 以前は dictionaryapi.dev を使っていましたが、ネットワークによっては遮断され「単語が見つかりません」になるため、到達性の高い Wiktionary に変更しました。

### 同梱辞書に単語を追加する

Claude Code で english-dictionary の `lookup_word` を実行し、返ってきた JSON を `dictionary.js` の
`window.SEED_DICTIONARY` に `"単語(小文字)": { ...返り値... }` の形で追加するだけです。
収録済み: ubiquitous, resilient, meticulous, inevitable, ambiguous, pragmatic, mitigate,
eloquent, coherent, robust, plausible, comprehensive, nuance, scrutinize, prevalent。

## ファイル構成

| ファイル | 役割 |
|---|---|
| `index.html` | アプリ本体（UI・ロジック・スタイルすべて内包） |
| `dictionary.js` | 同梱辞書（english-dictionary 由来、拡張可能） |
| `README.md` | このファイル |

ビルド不要・依存ゼロ。すべてバニラ JS です。
