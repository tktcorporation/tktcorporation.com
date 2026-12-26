/**
 * Purpose:
 * キャリアエントリー（単一の職歴項目）を2層構造（Layer 3: 職歴サマリー、Layer 2: 詳細ストーリー）で表示するアコーディオンコンポーネント。
 *
 * Context:
 * - Layer 3: 期間、職歴1行テキスト（career_public）、タグチップを常に表示
 * - Layer 2: クリックで展開し、状況・課題・やったこと・学び（detail_public）を構造化して表示
 * - アクセシビリティ対応（aria-expanded, aria-controls, キーボード操作）
 * - design-system.md のトークンに準拠
 */

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import type { CareerEntry } from "@/data/careerData";
import { parseDetailPublic } from "@/data/careerData";

interface CareerItemProps {
  entry: CareerEntry;
  defaultExpanded?: boolean;
  isExpandedControlled?: boolean;
  onToggle?: () => void;
}

export function CareerItem({
  entry,
  defaultExpanded = false,
  isExpandedControlled,
  onToggle,
}: CareerItemProps) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);

  const expanded =
    isExpandedControlled !== undefined
      ? isExpandedControlled
      : internalExpanded;

  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalExpanded((prev) => !prev);
    }
  };

  const parsed = parseDetailPublic(entry.detail_public);
  const panelId = `career-item-detail-${entry.id}`;

  return (
    <div className="bg-card rounded-lg border border-stone-200 p-4 transition-colors duration-200 hover:border-stone-300 md:p-5">
      {/* Layer 3: サマリーヘッダー（クリックで開閉） */}
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={handleToggle}
        className="group flex w-full items-start justify-between gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        <div className="flex-1 space-y-2">
          {/* 期間とタグ */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-xs text-stone-500">
              {entry.period}
            </span>
          </div>

          {/* Layer 3: 職歴1行サマリー */}
          <p className="text-sm leading-relaxed font-medium text-stone-900 md:text-base">
            {entry.career_public}
          </p>

          {/* タグチップ（折りたたみ時にも簡潔に表示） */}
          <div className="flex flex-wrap gap-1 pt-1">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 text-[10px] text-stone-600 md:text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 展開トグルアイコン */}
        <div className="mt-1 flex shrink-0 items-center gap-1 text-xs text-stone-400 transition-colors duration-200 group-hover:text-stone-600">
          <span className="hidden text-[11px] sm:inline">
            {expanded ? "閉じる" : "詳細を見る"}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 transition-transform duration-200 ${
              expanded ? "rotate-180 text-blue-500" : ""
            }`}
          />
        </div>
      </button>

      {/* Layer 2: 詳細ストーリー（アコーディオン開閉部） */}
      {expanded && (
        <div
          id={panelId}
          className="mt-4 border-t border-stone-100 pt-4 text-xs md:text-sm"
        >
          {parsed.situation ||
          parsed.challenge ||
          parsed.action ||
          parsed.learning ? (
            <dl className="grid gap-3.5 sm:grid-cols-1">
              {parsed.situation && (
                <div className="space-y-1">
                  <dt className="text-[11px] font-semibold tracking-wider text-stone-400 uppercase">
                    状況
                  </dt>
                  <dd className="leading-relaxed whitespace-pre-line text-stone-600">
                    {parsed.situation}
                  </dd>
                </div>
              )}

              {parsed.challenge && (
                <div className="space-y-1">
                  <dt className="text-[11px] font-semibold tracking-wider text-stone-400 uppercase">
                    課題
                  </dt>
                  <dd className="leading-relaxed whitespace-pre-line text-stone-600">
                    {parsed.challenge}
                  </dd>
                </div>
              )}

              {parsed.action && (
                <div className="space-y-1">
                  <dt className="text-[11px] font-semibold tracking-wider text-blue-600 uppercase">
                    やったこと
                  </dt>
                  <dd className="leading-relaxed whitespace-pre-line text-stone-700">
                    {parsed.action}
                  </dd>
                </div>
              )}

              {parsed.learning && (
                <div className="space-y-1">
                  <dt className="text-[11px] font-semibold tracking-wider text-stone-400 uppercase">
                    学び
                  </dt>
                  <dd className="leading-relaxed whitespace-pre-line text-stone-600">
                    {parsed.learning}
                  </dd>
                </div>
              )}
            </dl>
          ) : (
            <p className="leading-relaxed whitespace-pre-line text-stone-600">
              {parsed.raw}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
