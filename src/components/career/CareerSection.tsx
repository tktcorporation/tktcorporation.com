/**
 * Purpose:
 * キャリアセクション全体を表示するコンポーネント。
 * 全ステージのタイムライン表示、一括開閉コントロール、および概要ヘッダーを提供する。
 *
 * Context:
 * - LAPRAS株式会社でのWebアプリケーションエンジニアからPM的な役割、プレイングマネージャーへのキャリア進展を表現
 * - 「すべて展開」「すべて閉じる」機能で読み手の閲覧ニーズに対応
 * - 2層構造（Layer 3: 職歴サマリー、Layer 2: 詳細ストーリー）の統合表示
 */

import { ChevronsDown, ChevronsUp } from "lucide-react";
import { useState } from "react";

import { CAREER_ENTRIES, CAREER_STAGES } from "@/data/careerData";

import { CareerStageCard } from "./CareerStageCard";

interface CareerSectionProps {
  id?: string;
  showCompanyHeader?: boolean;
}

export function CareerSection({
  id = "career-section",
  showCompanyHeader = true,
}: CareerSectionProps) {
  // 各エントリーの開閉状態（デフォルトはすべて折りたたみ = Layer 3 表示）
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});

  const allExpanded =
    CAREER_ENTRIES.length > 0 &&
    CAREER_ENTRIES.every((entry) => expandedMap[entry.id]);

  const handleToggleAll = () => {
    const nextState = !allExpanded;
    const nextMap: Record<string, boolean> = {};
    for (const entry of CAREER_ENTRIES) {
      nextMap[entry.id] = nextState;
    }
    setExpandedMap(nextMap);
  };

  const handleToggleEntry = (entryId: string) => {
    setExpandedMap((prev) => ({
      ...prev,
      [entryId]: !prev[entryId],
    }));
  };

  return (
    <section id={id} className="mb-12" aria-labelledby="career-section-title">
      {/* セクションヘッダー */}
      <div className="mb-6 flex flex-col justify-between gap-3 border-b border-stone-200 pb-4 sm:flex-row sm:items-center">
        <div>
          <h2
            id="career-section-title"
            className="text-lg font-bold text-stone-900 md:text-xl"
          >
            Career Progression
          </h2>
          <p className="mt-0.5 text-xs text-stone-500 md:text-sm">
            職歴と役割の変遷（エンジニアからPdM・プレイングマネージャーへ）
          </p>
        </div>

        {/* 一括展開・折りたたみボタン */}
        <button
          type="button"
          onClick={handleToggleAll}
          className="bg-card inline-flex items-center gap-1.5 self-start rounded-md border border-stone-200 px-2.5 py-1 text-xs text-stone-600 transition-colors duration-200 hover:border-stone-300 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:self-auto"
        >
          {allExpanded ? (
            <>
              <ChevronsUp className="h-3.5 w-3.5 text-stone-400" />
              <span>すべて閉じる</span>
            </>
          ) : (
            <>
              <ChevronsDown className="h-3.5 w-3.5 text-stone-400" />
              <span>すべて展開する</span>
            </>
          )}
        </button>
      </div>

      {/* 雇用主・概要情報カード */}
      {showCompanyHeader && (
        <div className="mb-8 rounded-lg border border-stone-200 bg-stone-50/50 p-4 md:p-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <span className="text-xs font-semibold text-blue-600">
                所属企業
              </span>
              <h3 className="text-base font-bold text-stone-900 md:text-lg">
                LAPRAS株式会社
              </h3>
            </div>
            <p className="font-mono text-xs text-stone-500">
              Webアプリケーションエンジニア → PM的な役割
            </p>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-stone-600 md:text-sm">
            エンジニアとして仕様作成とリリースを担当する立場から、リリース責任と告知、施策企画の推進、チームリード、そして目標設計やプレイングマネージャーとしての1on1・評価運用まで、段階的に責任範囲を拡大してきた変遷です。
          </p>
        </div>
      )}

      {/* タイムライン一覧 */}
      <ol
        className="list-none"
        aria-label="Career progression stages from engineer to product manager"
      >
        {CAREER_STAGES.map((stage, index) => (
          <CareerStageCard
            key={stage.id}
            stage={stage}
            isLast={index === CAREER_STAGES.length - 1}
            expandedMap={expandedMap}
            onToggleEntry={handleToggleEntry}
          />
        ))}
      </ol>
    </section>
  );
}
