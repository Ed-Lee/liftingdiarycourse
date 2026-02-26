# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # 啟動開發伺服器 (http://localhost:3000)
npm run build    # 生產環境建置
npm start        # 啟動生產伺服器
npm run lint     # 執行 ESLint
```

## Tech Stack

- **Next.js 16** with App Router (`src/app/` 目錄)
- **React 19**
- **TypeScript 5** (strict mode)
- **Tailwind CSS v4** (PostCSS 整合)
- 字型：Geist Sans / Geist Mono（透過 Next.js Font Optimization）

## Architecture

使用 Next.js App Router 架構，路由檔案位於 `src/app/`：

- `src/app/layout.tsx` — 根 layout，含字型設定與全域 metadata
- `src/app/page.tsx` — 首頁
- `src/app/globals.css` — 全域樣式，含 Tailwind v4 import 與 CSS 自定義主題變數（支援 light/dark mode）

路徑別名：`@/*` 對應 `./src/*`（定義於 `tsconfig.json`）
