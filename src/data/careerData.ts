/**
 * Purpose:
 * 公開用キャリア経歴データ（career-data.json）の型定義、パーサー、
 * およびステージ別グルーピングを提供するデータモジュール。
 *
 * Context:
 * - LAPRAS株式会社におけるWebアプリケーションエンジニアからPM的な役割、
 *   プレイングマネージャーへの役割拡大・変遷を2層構造（Layer 3 職歴サマリー、Layer 2 詳細ストーリー）で表現する。
 * - 期間（period）の表記の曖昧さは改変せずそのまま保持する。
 * - detail_public（状況/課題/やったこと/学び）を構造化して提供する。
 */

import careerDataJson from "./career-data.json";

export interface CareerEntry {
  id: string;
  period: string;
  tags: string[];
  depends_on: string[];
  career_public: string;
  detail_public: string;
}

export interface ParsedDetail {
  situation?: string;
  challenge?: string;
  action?: string;
  learning?: string;
  raw: string;
}

export interface CareerStage {
  id: string;
  stageNumber: number;
  title: string;
  role: string;
  summary: string;
  entries: CareerEntry[];
}

/**
 * detail_public 文字列から「状況」「課題」「やったこと」「学び」をパースするヘルパー関数
 */
export function parseDetailPublic(text: string): ParsedDetail {
  const result: ParsedDetail = { raw: text };

  const lines = text.split("\n");
  let currentKey: "situation" | "challenge" | "action" | "learning" | null =
    null;
  const collected: Record<string, string[]> = {
    situation: [],
    challenge: [],
    action: [],
    learning: [],
  };

  for (const line of lines) {
    if (line.startsWith("状況：") || line.startsWith("状況:")) {
      currentKey = "situation";
      collected.situation.push(line.replace(/^状況[：:]\s*/, ""));
    } else if (line.startsWith("課題：") || line.startsWith("課題:")) {
      currentKey = "challenge";
      collected.challenge.push(line.replace(/^課題[：:]\s*/, ""));
    } else if (
      line.startsWith("やったこと：") ||
      line.startsWith("やったこと:")
    ) {
      currentKey = "action";
      collected.action.push(line.replace(/^やったこと[：:]\s*/, ""));
    } else if (line.startsWith("学び：") || line.startsWith("学び:")) {
      currentKey = "learning";
      collected.learning.push(line.replace(/^学び[：:]\s*/, ""));
    } else if (currentKey) {
      collected[currentKey].push(line);
    }
  }

  if (collected.situation.length > 0) {
    result.situation = collected.situation.join("\n").trim();
  }
  if (collected.challenge.length > 0) {
    result.challenge = collected.challenge.join("\n").trim();
  }
  if (collected.action.length > 0) {
    result.action = collected.action.join("\n").trim();
  }
  if (collected.learning.length > 0) {
    result.learning = collected.learning.join("\n").trim();
  }

  return result;
}

export const CAREER_ENTRIES: CareerEntry[] = careerDataJson as CareerEntry[];

/**
 * 依存関係 (depends_on) とキャリア進行順に基づくステージ定義
 * 会社: LAPRAS株式会社
 * 役割: Webアプリケーションエンジニア → PM的な役割
 */
export const CAREER_STAGES: CareerStage[] = [
  {
    id: "stage-1",
    stageNumber: 1,
    title: "エンジニアとして仕様〜リリース",
    role: "Webアプリケーションエンジニア",
    summary:
      "PdMの依頼をもとに仕様を策定し、開発からリリースまでを着実に担当する一エンジニアとしてスタート。",
    entries: CAREER_ENTRIES.filter((e) => e.id === "e003"),
  },
  {
    id: "stage-2",
    stageNumber: 2,
    title: "リリース責任・告知",
    role: "Webアプリケーションエンジニア（リリース責任・告知担当）",
    summary:
      "仕様作成にとどまらずリリースそのものに責任を持ち、リリース後のユーザーへのお知らせやメール配信まで一貫して担当。",
    entries: [
      CAREER_ENTRIES.find((e) => e.id === "e004")!,
      CAREER_ENTRIES.find((e) => e.id === "e005")!,
    ].filter(Boolean),
  },
  {
    id: "stage-3",
    stageNumber: 3,
    title: "PdM見習い",
    role: "Webアプリケーションエンジニア / PdM（見習い）",
    summary:
      "リリース・告知の延長で施策企画を打診され、PdMと2人体制で担当ラインの機能企画・開発を推進。",
    entries: CAREER_ENTRIES.filter((e) => e.id === "e006"),
  },
  {
    id: "stage-4",
    stageNumber: 4,
    title: "企画を一人で担う",
    role: "PM的な役割 / 施策企画",
    summary:
      "PdM不在後、チームの施策企画を一人で担当。チームリーダーと分担しながら企画推進力を高める。",
    entries: CAREER_ENTRIES.filter((e) => e.id === "e007"),
  },
  {
    id: "stage-5",
    stageNumber: 5,
    title: "企画・チームリード・目標策定",
    role: "PM的な役割 / チームリード",
    summary:
      "リーダー異動に伴い企画・チームリード・目標策定を一身に担い、小さく試す検証サイクルから予測年収機能などのヒット施策を創出。",
    entries: [
      CAREER_ENTRIES.find((e) => e.id === "e008")!,
      CAREER_ENTRIES.find((e) => e.id === "e010")!,
    ].filter(Boolean),
  },
  {
    id: "stage-6",
    stageNumber: 6,
    title: "チーム運営・PM推進と目標設計",
    role: "PM的な役割",
    summary:
      "複数人チームでの改善推進からチーム縮小後の高目標に向けた軌道修正まで、メンバーへの委任と方向性の整合を両立。",
    entries: [
      CAREER_ENTRIES.find((e) => e.id === "e000")!,
      CAREER_ENTRIES.find((e) => e.id === "e001")!,
    ].filter(Boolean),
  },
  {
    id: "stage-7",
    stageNumber: 7,
    title: "プレイングマネージャー／1on1・評価開始",
    role: "プレイングマネージャー / PM的な役割",
    summary:
      "自らも実装・リリースを行いながらメンバーを監修するプレイングマネージャーとして成果を出し、1on1や定期評価の運用を開始。",
    entries: [
      CAREER_ENTRIES.find((e) => e.id === "e002")!,
      CAREER_ENTRIES.find((e) => e.id === "e011")!,
    ].filter(Boolean),
  },
];
