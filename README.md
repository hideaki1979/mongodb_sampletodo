# 📋 MongoDB Todo App

MongoDB を使用した Trello ライクなタスク管理アプリケーションです。リストとカードを使ってタスクを効率的に管理できます。

## 🌟 概要

このプロジェクトは、Next.js 15 と MongoDB 6 を使用して構築されたモダンな TODO 管理アプリケーションです。リストとカードを使ってタスクを整理し、視覚的に管理することができます。

## ✨ 機能

### 主要機能

- **リスト管理**

  - リストの作成・編集・削除
  - リスト名のインライン編集

- **カード管理**

  - カードの作成・編集・削除
  - タイトルと詳細説明の設定

- **ユーザーインターフェース**
  - レスポンシブデザイン
  - 直感的なクリック操作
  - リアルタイム更新
  - 日本語対応

### 技術的特徴

- サーバーサイドレンダリング（SSR）対応
- RESTful API 設計
- TypeScript 完全対応
- MongoDB による高性能データベース

## 🛠️ 技術スタック

### フロントエンド

- ![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black?style=flat&logo=next.js) **Next.js 15.5.2** - React フレームワーク
- ![React](https://img.shields.io/badge/React-19.1.0-61dafb?style=flat&logo=react) **React 19.1.0** - UI ライブラリ
- ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat&logo=typescript) **TypeScript 5** - 型安全性
- ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38b2ac?style=flat&logo=tailwind-css) **Tailwind CSS 4** - スタイリング

### バックエンド

- ![MongoDB](https://img.shields.io/badge/MongoDB-6.19.0-47a248?style=flat&logo=mongodb) **MongoDB 6.19.0** - NoSQL データベース
- ![Next.js](https://img.shields.io/badge/API_Routes-Next.js-black?style=flat&logo=next.js) **Next.js API Routes** - バックエンド API

### 開発・インフラ

- ![Docker](https://img.shields.io/badge/Docker-Compose-2496ed?style=flat&logo=docker) **Docker & Docker Compose** - コンテナ化
- ![ESLint](https://img.shields.io/badge/ESLint-9-4b32c3?style=flat&logo=eslint) **ESLint 9** - コード品質管理
- ![Turbopack](https://img.shields.io/badge/Turbopack-Next.js-black?style=flat&logo=vercel) **Turbopack** - 高速ビルド

## 🚀 環境構築手順

### 前提条件

- Node.js 18.17 以上
- Docker & Docker Compose
- Git

### 1. リポジトリのクローン

```bash
git clone https://github.com/hideaki1979/mongodb_sampletodo.git
cd mongodb-todo-app
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. 環境変数の設定

`.env.local`ファイルを作成し、以下の環境変数を設定します：

```env

# MongoDB 接続 URL

MONGODB_URI=mongodb://username:password@localhost:27017/dbname

# Docker 環境用（オプション）

MONGO_ROOT_USERNAME=your-username
MONGO_ROOT_PASSWORD=your-password
MONGO_DATABASE=your-databasename
```

### 4. MongoDB の起動

```bash
# Docker Compose を使用して MongoDB を起動
docker-compose up -d
```

### 5. アプリケーションの起動

```bash
# 開発サーバーの起動
npm run dev
```

### 6. アクセス

ブラウザで [http://localhost:3000](http://localhost:3000) にアクセスしてください。

## 📊 プロジェクト構成図

```mermaid
graph TB
    subgraph "Frontend"
        A[Next.js App] --> B[React Components]
        B --> C[List Component]
        B --> D[Card Component]
        A --> E[API Routes]
    end

    subgraph "Backend"
        E --> F[MongoDB Driver]
        F --> G[(MongoDB Database)]
    end

    subgraph "Infrastructure"
        H[Docker Container] --> G
        I[Docker Compose] --> H
    end

    style A fill:#61dafb
    style G fill:#47a248
    style H fill:#2496ed
```

## 🗃️ データベース設計（ER 図）

```mermaid
erDiagram
    List ||--o{ Card : contains

    List {
        ObjectId _id PK
        string name
        number order
        Date createdAt
        Date updatedAt
    }

    Card {
        ObjectId _id PK
        ObjectId listId FK
        string title
        string description
        number order
        Date createdAt
        Date updatedAt
    }
```

## 📁 ディレクトリ構成

```
mongodb-todo-app/
├── 📄 README.md # プロジェクト説明書
├── 📄 package.json # 依存関係定義
├── 📄 docker-compose.yml # Docker 設定
├── 📄 init-mongo.js # MongoDB 初期化スクリプト
├── 📄 tsconfig.json # TypeScript 設定
├── 📄 eslint.config.mjs # ESLint 設定
├── 📄 postcss.config.mjs # PostCSS 設定
├── 📄 next.config.ts # Next.js 設定
├── 📄 next-env.d.ts # Next.js 型定義
├── 📁 public/ # 静的ファイル
│ ├── 🖼️ next.svg
│ ├── 🖼️ vercel.svg
│ └── 🖼️ ...
├── 📁 src/ # ソースコード
│ ├── 📁 app/ # Next.js App Router
│ │ ├── 📄 layout.tsx # ルートレイアウト
│ │ ├── 📄 page.tsx # ホームページ
│ │ ├── 📄 globals.css # グローバルスタイル
│ │ ├── 🖼️ favicon.ico
│ │ └── 📁 api/ # API Routes
│ │ ├── 📁 lists/ # リスト関連 API
│ │ │ ├── 📄 route.ts # リスト一覧・作成
│ │ │ └── 📁 [id]/
│ │ │ └── 📄 route.ts # リスト更新・削除
│ │ └── 📁 cards/ # カード関連 API
│ │ ├── 📄 route.ts # カード一覧・作成
│ │ └── 📁 [id]/
│ │ └── 📄 route.ts # カード更新・削除
│ ├── 📁 components/ # React コンポーネント
│ │ ├── 📄 List.tsx # リストコンポーネント
│ │ └── 📄 Card.tsx # カードコンポーネント
│ ├── 📁 lib/ # ユーティリティ
│ │ └── 📄 mongodb.ts # MongoDB 接続設定
│ └── 📁 types/ # TypeScript 型定義
│ └── 📄 index.ts # 共通型定義
└── 📁 node_modules/                # 依存関係
```

## 🔧 利用可能なスクリプト

```bash
# 開発サーバーの起動（Turbopack使用）
npm run dev

# プロダクションビルド
npm run build

# プロダクションサーバーの起動
npm start

# コードリンティング
npm run lint
```

## 🐳 Docker コマンド

```bash
# MongoDB起動
docker-compose up -d

# MongoDB停止
docker-compose down

# MongoDB再起動
docker-compose restart

# ログ確認
docker-compose logs mongodb
```

## 🤝 開発に参加する

1. このリポジトリをフォーク
2. 機能ブランチを作成 (`git checkout -b feature/AmazingFeature`)
3. 変更をコミット (`git commit -m 'Add some AmazingFeature'`)
4. ブランチにプッシュ (`git push origin feature/AmazingFeature`)
5. プルリクエストを作成

## 📝 ライセンス

このプロジェクトは [MIT License](https://opensource.org/licenses/MIT) の下で公開されています。

## 📞 サポート

問題や質問がある場合は、[Issues](../../issues) でお知らせください。

---

**Built with ❤️ using Next.js and MongoDB**
