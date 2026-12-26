/**
 * Purpose:
 * CareerSection および CareerItem コンポーネントの挙動を検証する。
 * 2層構造（Layer 3: 職歴サマリー、Layer 2: 詳細ストーリー）の表示・開閉動作、
 * 一括展開・折りたたみ機能、所属企業・ステージ表示を保証する。
 */

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CareerItem, CareerSection } from "@/components/career";
import type { CareerEntry } from "@/data/careerData";

const mockEntry: CareerEntry = {
  id: "test-001",
  period: "2025年頃",
  tags: ["プロダクトマネジメント", "仮説検証"],
  depends_on: [],
  career_public: "小さく試して改善サイクルを回すプロダクト開発を推進。",
  detail_public:
    "状況：新機能の企画を担当していました。\n課題：ユーザーのニーズを素早く把握すること。\nやったこと：プロトタイプを小さくリリースして反応を見ました。\n学び：小さく試すことの重要性を実感しました。",
};

describe("CareerItem", () => {
  it("デフォルト（折りたたみ時）は Layer 3 のサマリーのみ表示され、詳細ストーリーは非表示であること", () => {
    render(<CareerItem entry={mockEntry} />);

    // Layer 3 のサマリーとタグ、期間は表示されている
    expect(
      screen.getByText("小さく試して改善サイクルを回すプロダクト開発を推進。")
    ).toBeTruthy();
    expect(screen.getByText("2025年頃")).toBeTruthy();
    expect(screen.getByText("プロダクトマネジメント")).toBeTruthy();
    expect(screen.getByText("仮説検証")).toBeTruthy();

    // Layer 2 の詳細ストーリー（状況・課題・やったこと・学び）は非表示
    expect(screen.queryByText("新機能の企画を担当していました。")).toBeNull();
    expect(
      screen.queryByText("小さく試すことの重要性を実感しました。")
    ).toBeNull();
  });

  it("クリックすると展開され、Layer 2 の構造化された詳細（状況・課題・やったこと・学び）が表示されること", () => {
    render(<CareerItem entry={mockEntry} />);

    const toggle = screen.getByRole("button", {
      name: /小さく試して改善サイクルを回すプロダクト開発を推進。/,
    });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(toggle);

    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("新機能の企画を担当していました。")).toBeTruthy();
    expect(
      screen.getByText("ユーザーのニーズを素早く把握すること。")
    ).toBeTruthy();
    expect(
      screen.getByText("プロトタイプを小さくリリースして反応を見ました。")
    ).toBeTruthy();
    expect(
      screen.getByText("小さく試すことの重要性を実感しました。")
    ).toBeTruthy();

    // 見出しラベルが表示されていること
    expect(screen.getByText("状況")).toBeTruthy();
    expect(screen.getByText("課題")).toBeTruthy();
    expect(screen.getByText("やったこと")).toBeTruthy();
    expect(screen.getByText("学び")).toBeTruthy();
  });

  it("再クリックで折りたたまれること", () => {
    render(<CareerItem entry={mockEntry} />);

    const toggle = screen.getByRole("button", {
      name: /小さく試して改善サイクルを回すプロダクト開発を推進。/,
    });

    // 展開
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");

    // 折りたたみ
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("新機能の企画を担当していました。")).toBeNull();
  });
});

describe("CareerSection", () => {
  it("所属企業情報（LAPRAS株式会社）とステージ一覧が表示されること", () => {
    render(<CareerSection />);

    expect(screen.getByText("LAPRAS株式会社")).toBeTruthy();
    expect(screen.getByText("Career Progression")).toBeTruthy();
    expect(screen.getByText("Stage 1")).toBeTruthy();
    expect(screen.getByText("エンジニアとして仕様〜リリース")).toBeTruthy();
  });

  it("「すべて展開する」ボタンですべてのエントリーが一括展開されること", () => {
    render(<CareerSection />);

    const toggleAllButton = screen.getByRole("button", {
      name: /すべて展開する/,
    });

    fireEvent.click(toggleAllButton);

    // ボタンのテキストが「すべて閉じる」に変化する
    expect(screen.getByText("すべて閉じる")).toBeTruthy();

    // 詳細ストーリーが表示されていることを確認
    expect(
      screen.getByText(
        "もともとPdMがいて、その依頼を受けて仕様を作り、リリースする一エンジニアでした。"
      )
    ).toBeTruthy();

    // 再度クリックで「すべて閉じる」
    const closeAllButton = screen.getByRole("button", {
      name: /すべて閉じる/,
    });
    fireEvent.click(closeAllButton);

    expect(screen.getByText("すべて展開する")).toBeTruthy();
    expect(
      screen.queryByText(
        "もともとPdMがいて、その依頼を受けて仕様を作り、リリースする一エンジニアでした。"
      )
    ).toBeNull();
  });
});
