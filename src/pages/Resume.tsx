/**
 * Purpose:
 * 職務経歴書を表示するページ。
 * LAPRASから取得した経験データを基に、視覚的に分かりやすい形で
 * キャリアの経歴を提示する。
 *
 * Context:
 * - 経験を組織別・期間別にグループ化して表示
 * - 技術スタックは各経歴から抽出してハイライト（専用スキル一覧は持たない）
 * - ミニマルなライトテーマ、タイポグラフィと余白主導のデザイン
 * - ボーダーは構造上必須の箇所のみ（ナビの下線のみ残す）
 */

import { ArrowRight, Compass } from "lucide-react";
import { Link } from "react-router-dom";

import { CopyResumeButton } from "@/components/CopyResumeButton";
import { WavyUnderline } from "@/components/illustrations";
import { ExperienceSection, ExportSection } from "@/components/resume";
import { useResumeData } from "@/hooks/useResumeData";
import { splitTechAndDescription } from "@/utils/extractTechFromDescription";
import { formatDateRange } from "@/utils/formatDate";
import { formatDescription } from "@/utils/formatDescription";

function Resume() {
  const { companyGroups, resumeMarkdown, loading } = useResumeData();

  return (
    <div className="bg-background flex min-h-screen flex-col">
      <nav className="px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link
            to="/"
            className="text-sm text-stone-400 transition-colors duration-200 hover:text-stone-700"
          >
            Home
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link
              to="/career"
              className="inline-flex items-center gap-1.5 text-stone-500 transition-colors duration-200 hover:text-blue-600"
            >
              <Compass className="h-4 w-4" />
              Career
            </Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-3xl flex-grow px-6 py-8 md:py-12">
        <header className="mb-12 md:mb-16">
          <div className="mb-2 flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-stone-900 md:text-3xl">
              Resume
            </h1>
            <CopyResumeButton markdown={resumeMarkdown} variant="primary" />
          </div>
          <WavyUnderline className="text-blue-400" />
        </header>

        {/* Career Progression への導線カード */}
        <aside
          className="mb-10 rounded-lg border border-stone-200 bg-stone-50/50 p-4 transition-colors duration-200 hover:border-stone-300 md:p-5"
          aria-label="Career progression link"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-[11px] font-semibold tracking-wider text-blue-600 uppercase">
                Story &amp; Progression
              </span>
              <h2 className="text-sm font-bold text-stone-900 md:text-base">
                Career Progression（役割と責任の変遷）
              </h2>
              <p className="mt-0.5 text-xs text-stone-500 md:text-sm">
                エンジニアからPdM・プレイングマネージャーへのステップアップと各施策のストーリー
              </p>
            </div>
            <Link
              to="/career"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-blue-600 transition-colors duration-200 hover:text-blue-700 sm:text-sm"
            >
              詳細を見る
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>

        <ExperienceSection
          companyGroups={companyGroups}
          loading={loading}
          formatDate={formatDateRange}
          extractTechTags={(desc: string) =>
            splitTechAndDescription(desc).technologies
          }
          formatDescription={formatDescription}
        />

        <ExportSection />
      </main>

      <footer className="mt-auto py-8 text-center text-xs text-stone-300">
        <p>
          © {new Date().getFullYear()} tkt · Data from{" "}
          <a
            href="https://lapras.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-400 transition-colors duration-200 hover:text-blue-500"
          >
            LAPRAS
          </a>
        </p>
      </footer>
    </div>
  );
}

export default Resume;
