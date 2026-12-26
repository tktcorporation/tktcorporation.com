/**
 * Purpose:
 * 各職務経歴（Experience ID）に紐づく詳細ストーリー（Layer 2）のデータモジュール。
 * LAPRAS同期スクリプト（update-experiences.ts）と干渉せず、職歴データ（experiences.json）を
 * 損なうことなく、各期間の深いエピソード（状況/課題/やったこと/学び）を提供する。
 *
 * Context:
 * - 職歴（Layer 3）のベースラインは experiences.json の LAPRAS 由来コンテンツ
 * - 各経験エントリから「この時期の取り組みを詳しく」を開くことで本データ（Layer 2）を展開表示
 * - 期間（period）の曖昧さは改変せず保持
 */

import careerDataJson from "./career-data.json";

export interface ParsedStoryDetail {
  situation?: string;
  challenge?: string;
  action?: string;
  learning?: string;
  raw: string;
}

export interface ExperienceStory {
  id: string;
  period: string;
  title: string;
  summary: string;
  tags: string[];
  depends_on: string[];
  detail: ParsedStoryDetail;
}

interface RawCareerItem {
  id: string;
  period: string;
  tags: string[];
  depends_on: string[];
  career_public: string;
  detail_public: string;
}

/**
 * detail_public 文字列から「状況」「課題」「やったこと」「学び」をパースする関数
 */
export function parseStoryDetail(text: string): ParsedStoryDetail {
  const result: ParsedStoryDetail = { raw: text };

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

const rawList = careerDataJson as RawCareerItem[];

const rawMap: Record<string, RawCareerItem> = {};
for (const item of rawList) {
  rawMap[item.id] = item;
}

function buildStory(id: string, title: string): ExperienceStory {
  const raw = rawMap[id];
  if (!raw) {
    throw new Error(`Career story not found for id: ${id}`);
  }
  return {
    id: raw.id,
    period: raw.period,
    title,
    summary: raw.career_public,
    tags: raw.tags,
    depends_on: raw.depends_on,
    detail: parseStoryDetail(raw.detail_public),
  };
}

/**
 * 職歴ID (Experience ID in experiences.json) と詳細ストーリー (Layer 2) のマッピング。
 *
 * マッピング基準:
 * - 77809 (2025/08 - Present): Webアプリケーションエンジニア / プロダクトマネージャー
 *   - e008 (施策企画・チームリード・目標策定の一任)
 *   - e010 (仮説検証サイクルと予測年収機能のリリース・育成)
 *   - e000 (複数人チームでのPM役割と定着率改善)
 *   - e001 (少人数チームでの高い目標に向けた施策立案と委任・軌道修正)
 *   - e002 (プレイングマネージャーとしてのリリース告知と月末追い上げ)
 *   - e011 (1on1・コンディショニングと定期的評価運用の開始)
 *
 * - 69190 (2024/11 - 2025/07): C向け機能開発スクラムチーム
 *   - e006 (PdMと2人体制での担当ライン機能企画・開発、2025年5月頃)
 *   - e007 (PdM不在後、チームの施策企画を一人で担当)
 *
 * - 57891 (2023/11 - 2024/04): toB向けスクラム開発チーム
 *   - e005 (リリース後のユーザー告知・メール配信まで一貫対応)
 *
 * - 47772 (2022/10 - 2023/10): プロダクト開発スクラムチーム
 *   - e004 (仕様作成からリリースそのものに責任を持つ役割への発展)
 *
 * - 21993 (2022/01 - 2022/10): エンジニア・CSスクラムチーム
 *   - e003 (PdM依頼をもとにした仕様作成からリリースまでの担当)
 */
export const EXPERIENCE_STORIES_MAP: Record<number, ExperienceStory[]> = {
  // 2025/08 - Present: C獲得＆アクティブ化チーム (Webアプリケーションエンジニア / プロダクトマネージャー)
  77809: [
    buildStory("e008", "施策の企画・チームリード・目標策定を一人で担当"),
    buildStory("e010", "仮説検証サイクルと予測年収機能の企画・リリース・育成"),
    buildStory("e000", "複数人のチームでのPM的役割と定着率改善"),
    buildStory(
      "e001",
      "少人数チームでの高い目標に向けた施策立案と委任・軌道修正"
    ),
    buildStory(
      "e002",
      "プレイングマネージャーとしての開発・リリース告知と月末追い上げ"
    ),
    buildStory(
      "e011",
      "メンバーとの1on1（コンディショニング）と定期的な評価運用の開始"
    ),
  ],

  // 2024/11 - 2025/07: C向け機能開発スクラムチーム (Webアプリケーションエンジニア)
  69190: [
    buildStory(
      "e006",
      "PdMと2人体制での担当ライン機能企画・開発（2025年5月頃）"
    ),
    buildStory("e007", "PdM不在後、チームの施策企画を一人で担当"),
  ],

  // 2023/11 - 2024/04: toB向けスクラム開発チーム (Webアプリケーションエンジニア)
  57891: [
    buildStory("e005", "リリース後のユーザー告知やメール配信まで一貫して担当"),
  ],

  // 2022/10 - 2023/10: プロダクト開発スクラムチーム (Webアプリケーションエンジニア)
  47772: [buildStory("e004", "仕様作成からリリースそのものに責任を持つ役割へ")],

  // 2022/01 - 2022/10: エンジニア・CSスクラムチーム (Webアプリケーションエンジニア)
  21993: [buildStory("e003", "PdMの依頼をもとに仕様を作り、リリースまで担当")],
};

/**
 * 指定された職歴IDに紐づく詳細ストーリー一覧を取得する
 */
export function getStoriesForExperience(
  experienceId: number
): ExperienceStory[] {
  return EXPERIENCE_STORIES_MAP[experienceId] ?? [];
}
