/**
 * Purpose:
 * キャリア進行の各ステージをタイムライン形式で表示するカードコンポーネント。
 * ステージヘッダー（番号、ステージタイトル、役割、サマリー）と、そのステージ内の各エントリーを表示する。
 *
 * Context:
 * - 左側のドットマーカーと縦線によるタイムライン表現
 * - エンジニアからPdM・プレイングマネージャーへのステップアップを明確にするデザイン
 * - 各アイテムの開閉状態を個別または一括で制御可能
 */

import type { CareerStage } from "@/data/careerData";

import { CareerItem } from "./CareerItem";

interface CareerStageCardProps {
  stage: CareerStage;
  isLast?: boolean;
  expandedMap?: Record<string, boolean>;
  onToggleEntry?: (entryId: string) => void;
}

export function CareerStageCard({
  stage,
  isLast = false,
  expandedMap,
  onToggleEntry,
}: CareerStageCardProps) {
  const stageHeadingId = `career-stage-heading-${stage.id}`;

  return (
    <li className="list-none">
      <article
        aria-labelledby={stageHeadingId}
        className="relative pl-6 md:pl-8"
      >
        {/* タイムライン縦線 */}
        <div
          className={`absolute top-3 left-[5px] w-px bg-stone-200 ${
            isLast ? "bottom-6" : "bottom-0"
          }`}
        />

        {/* タイムラインドットマーカー */}
        <div className="ring-background absolute top-1.5 left-0 flex h-3 w-3 items-center justify-center rounded-full bg-blue-500 ring-4" />

        {/* ステージヘッダー */}
        <header className="mb-4">
          <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-xs font-semibold text-blue-600">
                Stage {stage.stageNumber}
              </span>
              <h3
                id={stageHeadingId}
                className="text-base font-bold tracking-tight text-stone-900 md:text-lg"
              >
                {stage.title}
              </h3>
            </div>
            <span className="shrink-0 text-xs font-medium text-stone-500">
              {stage.role}
            </span>
          </div>

          {/* ステージのサマリー */}
          <p className="mt-1 text-xs text-stone-500 md:text-sm">
            {stage.summary}
          </p>
        </header>

        {/* ステージ内のエントリー一覧 */}
        <div className="space-y-3 pb-8 md:space-y-4 md:pb-10">
          {stage.entries.map((entry) => (
            <CareerItem
              key={entry.id}
              entry={entry}
              isExpandedControlled={
                expandedMap ? expandedMap[entry.id] : undefined
              }
              onToggle={
                onToggleEntry ? () => onToggleEntry(entry.id) : undefined
              }
            />
          ))}
        </div>
      </article>
    </li>
  );
}
