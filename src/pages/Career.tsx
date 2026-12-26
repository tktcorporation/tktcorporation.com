/**
 * Purpose:
 * キャリアの変遷と詳細ストーリーを表示する専用ページ。
 * エンジニアからPdM・プレイングマネージャーへのステップアップの軌跡を
 * 2層構造（Layer 3: 職歴サマリー、Layer 2: 詳細ストーリー）で提供する。
 *
 * Context:
 * - LAPRAS株式会社での実体験に基づき、仕様策定からリリース告知、企画一人立ち、チームリード、目標設計、1on1・評価までの変遷を構造化表示
 * - 職務経歴書（Resume）と相互リンクでシームレスに連携
 * - ミニマルなライトテーマ、タイポグラフィと余白主導のデザイン
 */

import { ArrowLeft, FileText } from "lucide-react";
import { Link } from "react-router-dom";

import { CareerSection } from "@/components/career";
import { WavyUnderline } from "@/components/illustrations";

function Career() {
  return (
    <div className="bg-background flex min-h-screen flex-col">
      {/* ナビゲーション */}
      <nav className="px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-stone-400 transition-colors duration-200 hover:text-stone-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link
              to="/resume"
              className="inline-flex items-center gap-1.5 text-stone-500 transition-colors duration-200 hover:text-blue-600"
            >
              <FileText className="h-4 w-4" />
              Resume
            </Link>
          </div>
        </div>
      </nav>

      {/* メインコンテンツ */}
      <main className="mx-auto w-full max-w-3xl flex-grow px-6 py-8 md:py-12">
        <header className="mb-10 md:mb-14">
          <div className="mb-2">
            <h1 className="text-2xl font-bold tracking-tight text-stone-900 md:text-3xl">
              Career
            </h1>
            <p className="mt-1 text-sm text-stone-500 md:text-base">
              エンジニアからPdM・プレイングマネージャーへの役割拡大の軌跡
            </p>
          </div>
          <WavyUnderline className="text-blue-400" />
        </header>

        <CareerSection />
      </main>

      {/* フッター */}
      <footer className="mt-auto py-8 text-center text-xs text-stone-300">
        <p>© {new Date().getFullYear()} tktcorporation</p>
      </footer>
    </div>
  );
}

export default Career;
