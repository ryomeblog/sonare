# 画面設計書

## ローカル音楽プレイヤー (Android / Capacitor + React)

**Sonare — Local Music Player**

---

### 文書情報

| 項目 | 内容 |
|---|---|
| 文書名 | 画面設計書 |
| バージョン | 1.0 |
| 作成日 | 2026年4月20日 |
| 対応する設計書 | ローカル音楽プレイヤー設計書 v4.0 |
| 技術スタック | Capacitor + React + TypeScript + Tailwind CSS + Zustand |
| ステータス | ドラフト |

### 本書の目的

本書は、設計書 v4.0 で定義された機能要件・画面構成に基づき、各画面のレイアウト・コンポーネント配置・遷移・インタラクションを定義する。実装フェーズにおける UI 実装の指針となる。

---

## 目次

1. [画面一覧](#1-画面一覧)
2. [画面遷移](#2-画面遷移)
3. [共通デザイン仕様](#3-共通デザイン仕様)
4. [画面詳細](#4-画面詳細)
   - [4.1 スプラッシュ画面](#41-スプラッシュ画面-splashview)
   - [4.2 ウェルカム画面](#42-ウェルカム画面-welcomeview)
   - [4.3 権限要求画面](#43-権限要求画面-permissionview)
   - [4.4 ストレージ選択画面](#44-ストレージ選択画面-storageselectview)
   - [4.5 フォルダブラウザ画面](#45-フォルダブラウザ画面-folderview--メイン)
   - [4.6 フルプレイヤー画面](#46-フルプレイヤー画面-playerview)
   - [4.7 設定画面](#47-設定画面-settingsview)
5. [コンポーネント詳細](#5-コンポーネント詳細)
6. [状態遷移](#6-状態遷移)
7. [インタラクション仕様](#7-インタラクション仕様)

---

## 1. 画面一覧

| ID | 画面名 | パス | 表示タイミング | ワイヤーフレーム |
|---|---|---|---|---|
| SCR-01 | スプラッシュ | `/` | アプリ起動直後 | `01_splash.svg` |
| SCR-02 | ウェルカム | `/welcome` | 初回起動時のみ | `02_welcome.svg` |
| SCR-03 | 権限要求 | `/permission` | 初回起動時のみ | `03_permission.svg` |
| SCR-04 | ストレージ選択 | `/storage` | 複数ストレージ検出時のみ | `04_storage_select.svg` |
| SCR-05 | フォルダブラウザ | `/browse/*` | メイン画面。通常利用の中心 | `05_folder_browser.svg` |
| SCR-06 | フルプレイヤー | `/player` | ミニプレイヤータップ時(モーダル) | `06_full_player.svg` |
| SCR-07 | 設定 | `/settings` | 設定アイコンタップ時 | `07_settings.svg` |

---

## 2. 画面遷移

画面遷移の全体像は `00_flow_diagram.svg` を参照。

### 2.1 初回起動フロー

```
Splash → Welcome → Permission → (Storage Select) → Folder Browser
                                        ↑
                          複数ストレージ存在時のみ
                          単一の場合は Folder Browser に直行
```

### 2.2 2回目以降の起動フロー

```
Splash → Folder Browser
          ↑
    最終再生状態が復元される場合は
    ミニプレイヤーに情報を表示 (再生はしない)
```

### 2.3 メイン画面からの遷移

| 起点 | トリガー | 遷移先 | 種別 |
|---|---|---|---|
| Folder Browser | フォルダ行タップ | Folder Browser (深い階層) | 通常 |
| Folder Browser | 戻るボタン | Folder Browser (親階層) | 通常 |
| Folder Browser | トラックタップ | (遷移なし/再生開始のみ) | — |
| Folder Browser | ミニプレイヤータップ | Full Player | モーダル(下→上スライド) |
| Folder Browser | 設定アイコン | Settings | 通常 |
| Full Player | 下スワイプ / chevron | (直前画面へ) | モーダルクローズ |
| Settings | 戻るボタン | (直前画面へ) | 通常 |

### 2.4 ライフサイクルイベント

| イベント | 処理 |
|---|---|
| App 起動 | `LastPlayedService.restore()` で最終再生状態を取得し、存在すればミニプレイヤーに表示(自動再生なし) |
| バックグラウンド移行 | `LastPlayedService.save()` を呼び、再生自体は Foreground Service で継続 |
| トラック切替 | `LastPlayedService.save()` を10秒スロットリングで呼ぶ |
| App 終了 (onDestroy) | 最終保存。シャッフル/リピート/キューは破棄(次回 initial state) |

---

## 3. 共通デザイン仕様

### 3.1 デザイントークン (Tailwind テーマ)

| カテゴリ | トークン | 値 | 用途 |
|---|---|---|---|
| 背景 | `bg-bg` | `#0f0f0f` | 画面背景 (最暗) |
| 背景 | `bg-bg-elev` | `#1a1a1a` | ヘッダー・浮き要素 |
| 背景 | `bg-bg-card` | `#262626` | カード・モーダル |
| 前景 | `text-fg` | `#f5f1e8` | 本文テキスト |
| 前景 | `text-fg-muted` | `#8a8578` | セカンダリテキスト |
| 前景 | `text-fg-dim` | `#4a4739` | 補助・番号表示 |
| アクセント | `accent` | `#e8ac53` | プライマリ (琥珀色) |
| アクセント | `accent-warm` | `#c76a3f` | 補助アクセント |
| 罫線 | `line` | `#2a2a2a` | セクション区切り |

### 3.2 フォント

| 用途 | ファミリー | 備考 |
|---|---|---|
| 表示見出し・曲タイトル | `Fraunces` / `Noto Serif JP` | イタリック体で存在感 |
| 本文 | `Inter` / `Noto Sans JP` | 読みやすさ優先 |
| 数値・時刻・コード | `JetBrains Mono` | 等幅 |

### 3.3 スペーシング

Tailwind 標準の 4px ベース(`p-4` = 16px)。画面端の余白は最小 `px-6` (24px)。

### 3.4 タッチターゲット

- 最小 48×48dp (Material Design Guidelines 準拠)
- アイコンボタンは視覚的サイズ 20〜24dp、タップ領域は 48dp

### 3.5 アニメーション

| 対象 | ライブラリ | 仕様 |
|---|---|---|
| 画面遷移 | `framer-motion` AnimatePresence | 180ms ease-out slide |
| Full Player 開閉 | `framer-motion` | 300ms cubic-bezier(0.22, 1, 0.36, 1) slide-up |
| モーダル | `framer-motion` | 200ms fade + scale(0.96 → 1.0) |
| リストアイテム追加 | `framer-motion` | 150ms stagger |
| プログレスバー | CSS | 60fps 連続更新 (再生中のみ) |

### 3.6 セーフエリア

- 上部: `env(safe-area-inset-top)` 分を追加(ノッチ対応)
- 下部: `env(safe-area-inset-bottom)` 分を追加(ジェスチャーバー対応)
- Tailwind で `pt-safe` / `pb-safe` のカスタムユーティリティを定義

---

## 4. 画面詳細

### 4.1 スプラッシュ画面 (SplashView)

**ワイヤーフレーム**: `01_splash.svg`

#### 4.1.1 目的

起動時に 1〜2 秒表示し、その間にバックグラウンドで最終再生状態の復元処理を実行する。

#### 4.1.2 レイアウト

| 領域 | 内容 | 位置 |
|---|---|---|
| 中央 | ロゴ(円形 + S) | 画面中央やや上 |
| 中央下 | アプリ名 "Sonare" | ロゴ下 20dp |
| 中央下 | サブタイトル "LOCAL MUSIC PLAYER" | アプリ名下 |
| 下部 | ローディングドット | 画面下 40dp |

#### 4.1.3 使用コンポーネント

- カスタム SVG ロゴ
- ローディングドット(framer-motion の infinite アニメーション)

#### 4.1.4 状態

| 状態 | 条件 | 遷移先 |
|---|---|---|
| 復元中 | 処理中 | (そのまま待機) |
| 初回ユーザー | `onboarding_completed === false` | `/welcome` |
| リターニングユーザー | `onboarding_completed === true` | `/browse/[rootPath]` |

#### 4.1.5 アクセシビリティ

- `role="status"` でロード中を通知
- スクリーンリーダー向け `aria-label="Sonare 読み込み中"`

---

### 4.2 ウェルカム画面 (WelcomeView)

**ワイヤーフレーム**: `02_welcome.svg`

#### 4.2.1 目的

初回起動時にアプリの特徴(シンプル・オフライン・プライバシー)を簡潔に伝え、ユーザーの理解を得る。

#### 4.2.2 レイアウト

| 領域 | 内容 |
|---|---|
| 上部 | 見出し "Sonare へようこそ" |
| 中央 | 4つの特徴カード (アイコン + タイトル + 説明) |
| 下部 | CTA ボタン "はじめる" |
| 最下部 | ページインジケータ (3ドット) |

#### 4.2.3 特徴カード一覧

| アイコン | タイトル | 説明 |
|---|---|---|
| ♪ | フォルダそのまま | PCで整理した構造を尊重 |
| □ | 完全オフライン | 通信一切なし・広告なし |
| ▶ | バックグラウンド再生 | ロック画面から操作可 |
| ✓ | データ収集なし | ファイルは外に出ません |

#### 4.2.4 インタラクション

| 操作 | 挙動 |
|---|---|
| 「はじめる」タップ | `/permission` へ遷移 |
| 横スワイプ | 次/前のページへ (3ページ構成、将来機能) |

**v1.0 では1ページのみ表示し、ページインジケータは装飾のみ。複数ページ化は v1.1 以降。**

---

### 4.3 権限要求画面 (PermissionView)

**ワイヤーフレーム**: `03_permission.svg`

#### 4.3.1 目的

ストレージ権限を要求し、その理由(音楽再生に必要)とプライバシー保証を伝える。

#### 4.3.2 要求する権限

| Android バージョン | 権限 |
|---|---|
| Android 13+ (API 33+) | `READ_MEDIA_AUDIO` |
| Android 12 以下 | `READ_EXTERNAL_STORAGE` |

#### 4.3.3 レイアウト

| 領域 | 内容 |
|---|---|
| 上部 | ストレージアイコン(円形) |
| 中央上 | タイトル "音楽ファイルへのアクセス" |
| 中央 | 説明テキスト (2行) |
| 中央下 | プライバシー保証カード (チェックマーク + 2行説明) |
| 下部 | プライマリボタン "許可する" |
| 最下部 | テキストリンク "あとで" |

#### 4.3.4 インタラクション

| 操作 | 挙動 |
|---|---|
| 「許可する」タップ | Android OS の権限ダイアログを表示 |
| 権限許可 | `/browse/[rootPath]` へ遷移 |
| 権限拒否(一時) | 画面に留まり、理由再説明 |
| 権限拒否(永続) | 「設定を開く」ボタンに切り替え |
| 「あとで」タップ | `/browse/` へ遷移(空ライブラリ表示、設定から再要求可) |

#### 4.3.5 権限拒否時のフォールバック

`Folder Browser` で空状態を表示し、中央に「音楽を表示するには権限が必要です」と「許可する」ボタンを配置。

---

### 4.4 ストレージ選択画面 (StorageSelectView)

**ワイヤーフレーム**: `04_storage_select.svg`

#### 4.4.1 目的

端末に複数の音楽ディレクトリ(内部ストレージ + SDカード等)が存在する場合、ユーザーに起点を選択させる。

#### 4.4.2 表示条件

- 初回のみ、かつ `FolderBrowser.getMusicRoots()` が 2つ以上の候補を返す場合のみ表示
- 単一ストレージの場合は表示せず、自動的に `/browse/[rootPath]` へ遷移

#### 4.4.3 レイアウト

| 領域 | 内容 |
|---|---|
| ヘッダー | タイトル "ストレージを選択" (戻るボタンなし) |
| 説明 | "音楽フォルダが見つかった場所:" |
| 選択肢リスト | 各ストレージをカード表示(アイコン+名前+パス+曲数+ラジオ) |
| 注釈 | "※ あとで設定画面から切り替えられます" |
| 下部 | プライマリボタン "続行" |

#### 4.4.4 選択肢カードの表示内容

| 項目 | 例 |
|---|---|
| アイコン | 内部ストレージ: ボックス / SDカード: SD アイコン |
| 名前 | "内部ストレージ" / "SD カード" |
| パス | `/sdcard/Music` (monospace) |
| 曲数 | `248 tracks` |
| 選択状態 | ラジオボタン (accent色) |

#### 4.4.5 インタラクション

| 操作 | 挙動 |
|---|---|
| カードタップ | ラジオボタンが選択状態に切替、境界線が accent 色に |
| 「続行」タップ | 選択中のストレージを rootPath に設定し `/browse/[rootPath]` へ |

---

### 4.5 フォルダブラウザ画面 (FolderView / メイン)

**ワイヤーフレーム**: `05_folder_browser.svg`

#### 4.5.1 目的

音楽ルート以下のフォルダ階層をブラウズし、曲を再生する。アプリ利用時間の 90% 以上がこの画面。

#### 4.5.2 レイアウト

| 領域 | 内容 | 高さ |
|---|---|---|
| ヘッダー | 戻るボタン + パンくず(現在パス) + 設定アイコン | 56dp |
| セクションラベル | "FOLDERS" | 34dp |
| サブフォルダリスト | 各フォルダを行表示(仮想スクロール) | 可変 |
| セクションラベル | "TRACKS" | 34dp |
| トラックリスト | 現フォルダ直下の曲(仮想スクロール) | 可変 |
| ミニプレイヤー | 再生中のトラック情報 + 操作 | 64dp (再生中のみ表示) |

#### 4.5.3 パンくず表示ルール

- 最大 2 階層表示 ("Music / J-POP")
- 3階層以上は "... / Artist / Album" のように省略
- タップで階層を遡る

#### 4.5.4 フォルダ行

| 要素 | 内容 |
|---|---|
| アイコン | フォルダアイコン (accent 色のアウトライン) |
| 名前 | フォルダ名 |
| 曲数 | "42 tracks" (直下の曲数のみ、サブ階層は含まない) |
| 右端 | chevron ">" |
| 高さ | 52dp |

#### 4.5.5 トラック行

| 要素 | 非再生時 | 再生時 |
|---|---|---|
| 左端 | トラック番号 (例: "01") | 背景に accent ライン + EQ アニメ |
| タイトル | ファイル名 / ID3 タイトル | 同 (色強調) |
| アーティスト | ID3 アーティスト | 同 |
| 右端 | 長さ "3:42" | 同 |
| 背景 | 透明 | `bg-bg-elev` |

**再生中トラックは左端に 3dp の accent ライン**を表示し、再生中であることを視覚的に強調する。

#### 4.5.6 ミニプレイヤー

ミニプレイヤーは **再生中トラックがある場合のみ表示**。トラックが設定されていない(アプリ起動直後で最終再生の復元もない)場合は非表示。

| 要素 | 内容 |
|---|---|
| 上端 | プログレスバー (2dp、accent 色) |
| 左 | アートワーク (40×40dp) |
| 中央 | タイトル + アーティスト |
| 右 | 再生/一時停止ボタン + 次の曲ボタン |

**タップ領域**:
- アートワーク + 中央 → Full Player を開く
- ボタン部分 → 該当アクション実行(プレイヤーを開かない)

#### 4.5.7 インタラクション

| 操作 | 挙動 |
|---|---|
| フォルダタップ | `/browse/[parent]/[folder]/` へ遷移 (右→左スライド) |
| 戻るボタン | 親フォルダへ (左→右スライド) |
| Android 物理戻る | 親フォルダへ (ルートでは `exitApp()`) |
| トラックタップ | 現フォルダの全トラックをキューに設定して再生 |
| トラック長押し | コンテキストメニュー(情報表示・キュー追加等、v1.1+) |
| ミニプレイヤー中央タップ | Full Player を開く |
| ミニプレイヤー再生ボタン | 再生/一時停止切替 |
| 設定アイコンタップ | `/settings` へ遷移 |

#### 4.5.8 空状態

| 状態 | 表示 |
|---|---|
| 権限未許可 | 中央: "音楽を表示するには権限が必要です" + 「許可する」ボタン |
| 権限許可 / 曲なし | 中央: "このフォルダには音楽ファイルがありません" |
| サブフォルダのみ | "TRACKS" セクション自体を非表示 |

#### 4.5.9 パフォーマンス

- **仮想スクロール**: `@tanstack/react-virtual` で 1 フォルダ 10,000+ 曲に対応
- **メタデータ遅延読込**: 表示領域に入ったトラックから順に `getMetadata()` を呼ぶ
- **アートワーク遅延読込**: `IntersectionObserver` で画面内に入ったものだけ取得
- **フォルダキャッシュ**: `navigationStore` の LRU に直近 10 フォルダを保持

---

### 4.6 フルプレイヤー画面 (PlayerView)

**ワイヤーフレーム**: `06_full_player.svg`

#### 4.6.1 目的

再生中のトラックに集中できる没入型の UI を提供する。大きなアートワーク、全再生操作、ジェスチャー対応。

#### 4.6.2 表示形式

- **モーダル(下→上スライドで登場)**: `framer-motion` で 300ms アニメーション
- 背景は画面全体を覆う
- ルーティングは `/player`(スタック上に追加)

#### 4.6.3 レイアウト

| 領域 | 内容 | 高さ |
|---|---|---|
| トップバー | 下向き chevron + "NOW PLAYING FROM" + フォルダパス + ⋯ メニュー | 60dp |
| アートワーク | 260×260dp の正方形、センター配置 | 290dp |
| 曲情報 | タイトル(大) + アーティスト — アルバム | 60dp |
| プログレスバー | シーク可能バー + 経過時間 + 総時間 | 40dp |
| メインコントロール | シャッフル / 前 / 再生 / 次 / リピート | 80dp |
| キューヒント | "SWIPE UP FOR QUEUE" + 上線 | 60dp |

#### 4.6.4 アートワーク

- ID3 から取得した画像を表示
- 取得失敗または未設定時は ♪ アイコン + "NO ARTWORK" テキスト
- 角丸 8dp、薄いボーダー

#### 4.6.5 プログレスバー

- トラック幅: 4dp、選択中 6dp
- つまみ (handle): 12dp 円 (accent 色)
- ドラッグ時にハプティックフィードバック(Capacitor Haptics)
- ドラッグ中は時刻表示がリアルタイム更新
- 指を離した時点で `seekTo` 実行

#### 4.6.6 メインコントロール

| ボタン | サイズ | 色 | 動作 |
|---|---|---|---|
| シャッフル | 28dp | 有効時 accent、無効時 muted | `setShuffle(!shuffle)` |
| 前の曲 | 36dp | fg | `previous()` |
| 再生/一時停止 | 64dp 円 | fg背景 / bg文字 | `toggle()` |
| 次の曲 | 36dp | fg | `next()` |
| リピート | 28dp | off時 muted、all/one時 accent | 3モード循環 |

#### 4.6.7 インタラクション

| 操作 | 挙動 |
|---|---|
| chevron タップ | プレイヤーを閉じる(下へスライド) |
| 下スワイプ | プレイヤーを閉じる |
| ⋯ メニュー | トラック情報・フォルダへ移動等(v1.0 では最小限) |
| 上スワイプ | キュー表示 (v1.1+) |
| アートワーク左スワイプ | 次の曲 |
| アートワーク右スワイプ | 前の曲 |

#### 4.6.8 アクセシビリティ

- 全コントロールに `aria-label` を付与
- 再生/一時停止ボタンは状態に応じて label が変化
  - 停止時: "再生"
  - 再生時: "一時停止"

---

### 4.7 設定画面 (SettingsView)

**ワイヤーフレーム**: `07_settings.svg`

#### 4.7.1 目的

アプリの環境設定・アプリ情報を管理する。

#### 4.7.2 セクション構成

**APPEARANCE (見た目)**
| 項目 | 現在値 | タップ時 |
|---|---|---|
| テーマ | "ダーク" | モーダルで選択 (ダーク固定、将来拡張) |
| 言語 | "日本語" | モーダルで選択 (日本語/English) |

**LIBRARY (ライブラリ)**
| 項目 | 現在値 | タップ時 |
|---|---|---|
| ストレージ | `/sdcard/Music` | `/storage` へ遷移 (切替可能) |
| ストレージ権限 | "許可済み" ✓ / "未許可" | OS 設定画面を開く / 権限要求 |

**ABOUT (アプリ情報)**
| 項目 | 表示 | タップ時 |
|---|---|---|
| バージョン | "1.0.0" | なし (表示のみ) |
| プライバシーポリシー | 外部リンクアイコン | 外部ブラウザで HTTPS リンクを開く |
| オープンソースライセンス | chevron | ライセンス一覧画面 |

#### 4.7.3 レイアウト

| 領域 | 内容 |
|---|---|
| ヘッダー | 戻るボタン + "設定" |
| セクション | ラベル(mono、大文字、muted) + 項目リスト |

各項目は以下の行構造:
- 高さ: 56dp (2行) または 48dp (1行)
- 左: タイトル
- 右: 現在値 (muted) or chevron ">" or 外部リンクアイコン
- 下端: 罫線

#### 4.7.4 インタラクション

| 操作 | 挙動 |
|---|---|
| テーマタップ | モーダル表示 (v1.0 はダークのみ、disabled) |
| 言語タップ | モーダル表示 (日本語/English 選択) |
| ストレージタップ | `/storage` へ遷移 |
| 権限タップ (許可済み) | OS の権限設定画面を開く |
| 権限タップ (未許可) | 権限要求ダイアログを表示 |
| プライバシーポリシータップ | Capacitor Browser で HTTPS リンクを開く |
| ライセンスタップ | `/settings/licenses` へ遷移 (v1.0 では簡易表示) |

---

## 5. コンポーネント詳細

本セクションでは、設計書 v4.0 の第7章で定義された主要コンポーネントの Props・状態・イベントを詳細化する。

### 5.1 UI プリミティブ

#### 5.1.1 `<Button>`

```tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}
```

**スタイル定義**:
| variant | 背景 | テキスト | ボーダー |
|---|---|---|---|
| primary | `bg-accent` | `text-bg` | なし |
| secondary | `bg-bg-card` | `text-fg` | `border-line` |
| ghost | `transparent` | `text-fg` | なし |

#### 5.1.2 `<IconButton>`

```tsx
interface IconButtonProps {
  icon: React.ReactNode;
  ariaLabel: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
}
```

#### 5.1.3 `<Breadcrumb>`

```tsx
interface BreadcrumbProps {
  path: string;          // "Music/J-POP/Artist"
  rootPath: string;      // "/storage/emulated/0/Music"
  onSegmentClick?: (path: string) => void;
}
```

**表示ルール**:
- rootPath を基準に相対化("Music / J-POP / Artist")
- 3 階層以上は "... / 親 / 現在" に省略
- 現在の階層はクリック不可

### 5.2 プレイヤー系

#### 5.2.1 `<MiniPlayer>`

```tsx
// Propsなし (Zustand playerStoreから直接購読)
// 表示条件: currentTrack !== null
```

**イベント**:
| 領域 | 動作 |
|---|---|
| アートワーク + 情報エリア | `openFullPlayer()` |
| 再生/一時停止 | `toggle()` |
| 次の曲 | `next()` |

#### 5.2.2 `<FullPlayer>`

```tsx
// Propsなし (Zustand playerStoreから直接購読)
// 表示条件: isFullPlayerOpen === true
```

#### 5.2.3 `<PlayerControls>`

```tsx
interface PlayerControlsProps {
  size?: 'compact' | 'full';     // mini / full で使い分け
  showShuffle?: boolean;
  showRepeat?: boolean;
}
```

#### 5.2.4 `<ProgressBar>`

```tsx
interface ProgressBarProps {
  position: number;       // 秒
  duration: number;       // 秒
  onSeek: (position: number) => void;
  variant?: 'mini' | 'full';
}
```

**挙動**:
- ドラッグ中は `onSeek` を呼ばず、ローカルの preview position を表示
- ドラッグ終了 (pointerup) で `onSeek` を呼ぶ
- ドラッグ開始時にハプティック (Haptics.impact light)

#### 5.2.5 `<Equalizer>`

```tsx
interface EqualizerProps {
  playing: boolean;      // trueならアニメ、falseなら停止(静止状態)
  size?: 'sm' | 'md';
}
```

### 5.3 フォルダ系

#### 5.3.1 `<FolderRow>`

```tsx
interface FolderRowProps {
  folder: SubFolder;
  onClick: (folder: SubFolder) => void;
}
```

#### 5.3.2 `<TrackRow>`

```tsx
interface TrackRowProps {
  track: Track;
  index: number;
  isPlaying: boolean;     // 現在再生中か
  isPaused?: boolean;     // 再生中だがポーズ中か
  onClick: (track: Track, index: number) => void;
  onLongPress?: (track: Track) => void;  // v1.1+
}
```

#### 5.3.3 `<FolderList>`

```tsx
interface FolderListProps {
  contents: FolderContents;
  currentTrackUri: string | null;
  onFolderClick: (folder: SubFolder) => void;
  onTrackClick: (track: Track, index: number) => void;
}
```

**仮想スクロール実装**: `@tanstack/react-virtual` の `useVirtualizer`

### 5.4 レイアウト系

#### 5.4.1 `<AppHeader>`

```tsx
interface AppHeaderProps {
  title?: string;
  breadcrumb?: { path: string; rootPath: string };
  showBackButton?: boolean;
  onBack?: () => void;
  actions?: React.ReactNode;  // 右側アクションボタン
}
```

#### 5.4.2 `<SafeArea>`

```tsx
interface SafeAreaProps {
  top?: boolean;
  bottom?: boolean;
  children: React.ReactNode;
}
```

CSS `env(safe-area-inset-*)` を用いて padding を挿入。

---

## 6. 状態遷移

### 6.1 再生状態の遷移

```
                      ┌──────────────┐
                      │     Idle     │  (currentTrack === null)
                      └──────┬───────┘
                             │ playFromFolder()
                             ▼
                      ┌──────────────┐
      pause() ────────│   Playing    │◄──────── toggle()
                      └──────┬───────┘
                             │ pause()
                             ▼
                      ┌──────────────┐
                      │    Paused    │
                      └──────┬───────┘
                             │ toggle() / play()
                             ▼
                      ┌──────────────┐
                      │   Playing    │
                      └──────────────┘

  末尾到達時:
    repeat === 'off'   → next()が最後なら stop → Idle
    repeat === 'all'   → 先頭に戻って再生継続
    repeat === 'one'   → 同じ曲を最初から
```

### 6.2 権限状態の遷移

```
                  ┌──────────────┐
                  │   Unknown    │  (アプリ起動直後)
                  └──────┬───────┘
                         │ checkPermission()
                         ▼
                  ┌──────────────┐
                  │   Checking   │
                  └──┬────────┬──┘
          granted    │        │  not granted
                     ▼        ▼
             ┌──────────┐  ┌──────────────────┐
             │ Granted  │  │  Need Request    │
             └──────────┘  └────────┬─────────┘
                                    │ requestPermission()
                                    ▼
                            ┌──────────────────┐
                            │   Requesting     │
                            └──┬────────────┬──┘
                      granted  │            │  denied
                               ▼            ▼
                        ┌─────────┐  ┌──────────────┐
                        │ Granted │  │    Denied    │
                        └─────────┘  └──────────────┘
                                          │ (再要求 or 設定へ)
                                          ▼
                                    ┌──────────────┐
                                    │ Need Request │
                                    └──────────────┘
```

### 6.3 ナビゲーション状態

```
currentPath は常に String。
階層遷移:
  "/" → "/Music" → "/Music/J-POP" → "/Music/J-POP/Artist"

戻る:
  深い階層 → 一つ上の階層
  ルート ($rootPath と一致) → Android.exitApp()
```

---

## 7. インタラクション仕様

### 7.1 ジェスチャー一覧

| ジェスチャー | 画面 | 動作 |
|---|---|---|
| タップ | 全般 | アイテム選択・ボタン操作 |
| 長押し (500ms) | Folder Browser (track) | コンテキストメニュー表示 (v1.1+) |
| 水平スワイプ | Welcome | 次/前のページ (v1.1+) |
| 下スワイプ | Full Player | プレイヤーを閉じる |
| 上スワイプ | Full Player | キュー表示 (v1.1+) |
| 左スワイプ | Full Player (アートワーク) | 次の曲 |
| 右スワイプ | Full Player (アートワーク) | 前の曲 |
| ドラッグ | ProgressBar | シーク |
| ピンチ | — | 未使用 |

### 7.2 Android 物理戻るボタン

| 現在画面 | 挙動 |
|---|---|
| Splash | 無効 |
| Welcome | `exitApp()` |
| Permission | 前画面へ |
| Storage Select | `exitApp()` (戻っても意味がないため) |
| Folder Browser (ルート) | `exitApp()` |
| Folder Browser (下層) | 親フォルダへ |
| Full Player | プレイヤーを閉じる |
| Settings | 前画面へ |

`useBackButton` カスタムフックで `@capacitor/app` の `backButton` イベントを購読し、上記ロジックを実装する。

### 7.3 ハプティックフィードバック (Capacitor Haptics)

| トリガー | 強度 |
|---|---|
| プライマリボタンタップ | light |
| 再生/一時停止 | light |
| 次/前の曲 | light |
| プログレスバードラッグ開始 | light |
| リピート/シャッフル切替 | medium |
| エラー | notification (warning) |

### 7.4 キーボードショートカット (外付けキーボード時)

| キー | 動作 |
|---|---|
| Space | 再生/一時停止 |
| → | 次の曲 |
| ← | 前の曲 |
| ↑ | 音量+ (システム) |
| ↓ | 音量- (システム) |
| Esc | Full Player を閉じる |

### 7.5 ハードウェアメディアキー / Bluetooth

MediaSession API により自動対応。以下が動作:

| キー | 動作 |
|---|---|
| Play/Pause | 再生/一時停止トグル |
| Next Track | 次の曲 |
| Previous Track | 前の曲 |
| Headset ボタン (1回) | 再生/一時停止 |
| Headset ボタン (2回連続) | 次の曲 |
| Headset ボタン (3回連続) | 前の曲 |

---

## 8. 画面設計書で扱わない事項

以下は設計書 v4.0 または今後の詳細設計で扱う:

- データモデルの詳細 → 設計書 9章
- Capacitor プラグインの詳細 → 設計書 10章
- 状態管理の実装詳細(Zustand store 実装) → 設計書 8章
- ビルド・デプロイ → 設計書 13章

---

**次のステップ**: 本画面設計書の承認後、実装フェーズに入る。

プロジェクトセットアップ → デザインシステム構築 → Web UI 実装 (MVP) の順で進行する。
