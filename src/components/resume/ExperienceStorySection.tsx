/**
 * Purpose:
 * 各職務経歴エントリー（Experience）に紐づく詳細ストーリー（Layer 2）を表示するコンポーネント。
 * 「この時期の取り組みを詳しく」トグルにより、該当期間の具体的なエピソード
 * （状況、課題、やったこと、学び）をインラインで展開・深掘りできる。
 *
 * Context:
 * - Layer 3（LAPRAS品質の職歴サマリー・業務・成果）を損なわず、読者の興味に応じてLayer 2を展開
 * - design-system.md のトークン（stone系カラー、控えめなボーダー、抑制されたアニメーション）に完全準拠
 * - 職歴エントリIDに紐づくストーリー（experienceStories.ts）を参照
 */

import { ChevronDown, Sparkles } from "lucide-react";
import { useState } from "react";

import type { ExperienceStory } from "@/data/experienceStories";

interface ExperienceStorySectionProps {
  stories: ExperienceStory[];
  experienceId: number;
}

interface StoryItemProps {
  story: ExperienceStory;
  isFirst: boolean;
}

function StoryItem({ story, isFirst }: StoryItemProps) {
  const { detail } = story;

  return (
    <article className={isFirst ? "" : "border-t border-stone-200/80 pt-4"}>
      {/* ストーリーヘッダー */}
      <header className="space-y-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
          <h5 className="text-xs font-semibold text-stone-900 md:text-sm">
            {story.title}
          </h5>
          <span className="font-mono text-[10px] text-stone-400">
            {story.period}
          </span>
        </div>

        {/* サマリー (career_public) */}
        <p className="text-xs leading-relaxed text-stone-600">
          {story.summary}
        </p>

        {/* タグチップ */}
        {story.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {story.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded border border-stone-200 bg-white px-1.5 py-0.5 text-[10px] text-stone-500"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* 詳細（状況・課題・やったこと・学び） */}
      <div className="mt-3 rounded border border-stone-200/60 bg-white/70 p-3 text-xs">
        {detail.situation ||
        detail.challenge ||
        detail.action ||
        detail.learning ? (
          <dl className="space-y-2.5">
            {detail.situation && (
              <div>
                <dt className="text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
                  状況
                </dt>
                <dd className="mt-0.5 leading-relaxed whitespace-pre-line text-stone-600">
                  {detail.situation}
                </dd>
              </div>
            )}

            {detail.challenge && (
              <div>
                <dt className="text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
                  課題
                </dt>
                <dd className="mt-0.5 leading-relaxed whitespace-pre-line text-stone-600">
                  {detail.challenge}
                </dd>
              </div>
            )}

            {detail.action && (
              <div>
                <dt className="text-[10px] font-semibold tracking-wider text-blue-600 uppercase">
                  やったこと
                </dt>
                <dd className="mt-0.5 leading-relaxed whitespace-pre-line text-stone-700">
                  {detail.action}
                </dd>
              </div>
            )}

            {detail.learning && (
              <div>
                <dt className="text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
                  学び
                </dt>
                <dd className="mt-0.5 leading-relaxed whitespace-pre-line text-stone-600">
                  {detail.learning}
                </dd>
              </div>
            )}
          </dl>
        ) : (
          <p className="leading-relaxed whitespace-pre-line text-stone-600">
            {detail.raw}
          </p>
        )}
      </div>
    </article>
  );
}

export function ExperienceStorySection({
  stories,
  experienceId,
}: ExperienceStorySectionProps) {
  const [open, setOpen] = useState(false);

  if (stories.length === 0) {
    return null;
  }

  const panelId = `experience-stories-panel-${experienceId}`;

  return (
    <div className="mt-3 border-t border-stone-100 pt-2.5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        className="group inline-flex items-center gap-1.5 rounded text-xs font-medium text-stone-500 transition-colors duration-200 hover:text-blue-600 focus:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
      >
        <Sparkles className="h-3.5 w-3.5 text-stone-400 transition-colors duration-200 group-hover:text-blue-500" />
        <span>この時期の取り組みを詳しく ({stories.length}件のエピソード)</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-stone-400 transition-transform duration-200 group-hover:text-blue-500 ${
            open ? "rotate-180 text-blue-500" : ""
          }`}
        />
      </button>

      {open && (
        <div
          id={panelId}
          className="mt-3 space-y-4 rounded-md border border-stone-200/90 bg-stone-50/60 p-3.5 md:p-4"
        >
          <div className="flex items-center justify-between border-b border-stone-200/80 pb-2">
            <span className="text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
              エピソード詳細・学び
            </span>
            <span className="text-[10px] text-stone-400">
              全 {stories.length} 件
            </span>
          </div>

          <div className="space-y-4">
            {stories.map((story, index) => (
              <StoryItem key={story.id} story={story} isFirst={index === 0} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
