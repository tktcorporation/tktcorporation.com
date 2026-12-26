/**
 * Purpose:
 * ExperienceStorySection の表示およびアコーディオン挙動を検証する。
 * 職歴詳細から「この時期の取り組みを詳しく」トグルをクリックすることで
 * 該当期間の詳細ストーリー（状況/課題/やったこと/学び）が正しく展開されることを保証する。
 */

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CompanyGroupCard } from "@/components/resume/ExperienceCard";
import { ExperienceStorySection } from "@/components/resume/ExperienceStorySection";
import type { ExperienceStory } from "@/data/experienceStories";
import type { CompanyGroup, Experience } from "@/types/experience";

const mockStories: ExperienceStory[] = [
  {
    id: "e-test-1",
    period: "2025年頃",
    title: "テストストーリーのタイトル",
    summary: "テストストーリーの1行サマリーです。",
    tags: ["プロダクトマネジメント", "仮説検証"],
    depends_on: [],
    detail: {
      situation: "新機能の企画を担当していました。",
      challenge: "ユーザーの課題を素早く捉えること。",
      action: "プロトタイプを小さくリリースして検証しました。",
      learning: "小さく試すことの重要性を学びました。",
      raw: "状況：...\n課題：...\nやったこと：...\n学び：...",
    },
  },
];

describe("ExperienceStorySection", () => {
  it("storiesが空配列の場合は何もレンダリングしないこと", () => {
    const { container } = render(
      <ExperienceStorySection stories={[]} experienceId={99999} />
    );
    expect(container.firstChild).toBeNull();
  });

  it("デフォルトでは展開ボタンのみ表示され、エピソード詳細は非表示であること", () => {
    render(
      <ExperienceStorySection stories={mockStories} experienceId={99999} />
    );

    const button = screen.getByRole("button", {
      name: /この時期の取り組みを詳しく \(1件のエピソード\)/,
    });
    expect(button).toBeTruthy();
    expect(button.getAttribute("aria-expanded")).toBe("false");

    // 詳細テキストは非表示
    expect(screen.queryByText("テストストーリーのタイトル")).toBeNull();
    expect(screen.queryByText("新機能の企画を担当していました。")).toBeNull();
  });

  it("トグルをクリックするとストーリー詳細（タイトル・タグ・状況・課題・やったこと・学び）が表示されること", () => {
    render(
      <ExperienceStorySection stories={mockStories} experienceId={99999} />
    );

    const button = screen.getByRole("button", {
      name: /この時期の取り組みを詳しく/,
    });
    fireEvent.click(button);

    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("テストストーリーのタイトル")).toBeTruthy();
    expect(
      screen.getByText("テストストーリーの1行サマリーです。")
    ).toBeTruthy();
    expect(screen.getByText("プロダクトマネジメント")).toBeTruthy();
    expect(screen.getByText("仮説検証")).toBeTruthy();

    expect(screen.getByText("状況")).toBeTruthy();
    expect(screen.getByText("新機能の企画を担当していました。")).toBeTruthy();
    expect(screen.getByText("課題")).toBeTruthy();
    expect(screen.getByText("ユーザーの課題を素早く捉えること。")).toBeTruthy();
    expect(screen.getByText("やったこと")).toBeTruthy();
    expect(
      screen.getByText("プロトタイプを小さくリリースして検証しました。")
    ).toBeTruthy();
    expect(screen.getByText("学び")).toBeTruthy();
    expect(
      screen.getByText("小さく試すことの重要性を学びました。")
    ).toBeTruthy();
  });
});

describe("CompanyGroupCard with Stories Integration", () => {
  const mockExperienceWithStories: Experience = {
    id: 77809, // LAPRASのPdMエントリ（マッピング済み）
    organization_name: "LAPRAS株式会社",
    is_client_work: false,
    client_company_name: "",
    positions: [
      { id: 3, job_position_name: "Webアプリケーションエンジニア" },
      { id: 12, job_position_name: "プロダクトマネージャー" },
    ],
    position_name: "ソフトウェアエンジニア",
    start_year: 2025,
    start_month: 8,
    end_year: null,
    end_month: null,
    description: "C獲得＆アクティブ化チーム",
    updated_at: "2026-03-24T03:45:35.033490+00:00",
  };

  const mockCompany: CompanyGroup = {
    company_name: "LAPRAS株式会社",
    overall_start_year: 2025,
    overall_start_month: 8,
    overall_end_year: null,
    overall_end_month: null,
    groups: [
      {
        organization_name: "LAPRAS株式会社",
        is_client_work: false,
        client_company_name: "",
        total_start_year: 2025,
        total_start_month: 8,
        total_end_year: null,
        total_end_month: null,
        experiences: [mockExperienceWithStories],
      },
    ],
  };

  it("ロールを展開すると「この時期の取り組みを詳しく」が表示され、クリックでストーリーが読めること", () => {
    render(
      <CompanyGroupCard
        company={mockCompany}
        formatDate={() => "2025/08 - Present"}
        extractTechTags={() => []}
        formatDescription={(desc) => <p>{desc}</p>}
      />
    );

    // まず職歴ロールを展開
    const roleToggle = screen.getByRole("button", {
      name: /Webアプリケーションエンジニア · プロダクトマネージャー/,
    });
    fireEvent.click(roleToggle);

    // 職歴のLAPRAS由来の説明が表示されている
    expect(screen.getByText("C獲得＆アクティブ化チーム")).toBeTruthy();

    // 「この時期の取り組みを詳しく」ボタンが表示されている
    const storyToggle = screen.getByRole("button", {
      name: /この時期の取り組みを詳しく \(6件のエピソード\)/,
    });
    expect(storyToggle).toBeTruthy();

    // ストーリーを開く
    fireEvent.click(storyToggle);

    // マッピングされたストーリー（予測年収やチームリード等）が表示される
    expect(
      screen.getByText("仮説検証サイクルと予測年収機能の企画・リリース・育成")
    ).toBeTruthy();
  });
});
