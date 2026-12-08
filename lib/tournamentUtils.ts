import fs from 'fs';
import path from 'path';

/**
 * 試合結果ページ (/results/[tournament_id]) が有効に存在するかを判定する。
 * tournament_id が設定されており、対応するスコアCSVが public/data/ に存在する場合のみ true。
 */
export function hasTournamentResult(t: any): boolean {
  if (!t?.tournament_id) return false;

  const csvField = (t.csv_name || t.tournament_id || '').toString().trim();
  if (!csvField) return false;

  const baseName = csvField.replace(/\.csv$/i, '');
  const dataDir = path.join(process.cwd(), 'public', 'data');

  return (
    fs.existsSync(path.join(dataDir, `${baseName}.csv`)) ||
    fs.existsSync(path.join(dataDir, `${baseName}_2.csv`)) ||
    fs.existsSync(path.join(dataDir, `${baseName}_1.csv`))
  );
}

/**
 * 試合結果がないイベント（強化合宿など）に対する特集レポートURLを返す。
 */
export function getTournamentReportUrl(t: any): string | null {
  if (t?.report_url) return t.report_url;

  const title = (t?.title || '').toString();
  const date = (t?.date || '').toString();
  if (title.includes('強化合宿') && date.includes('2026')) {
    return '/pro-test-2026#camp-report';
  }

  return null;
}

/**
 * 開催日文字列（「2026.10.19」や「2026年10月19日（月）〜22日（木）」など）から年・月・日を安全に抽出する。
 */
export function parseTournamentDateParts(dateStr?: string): { year: string; monthDay: string; month: string } {
  if (!dateStr) return { year: 'OTHER', monthDay: '--', month: '--' };

  const dotParts = dateStr.split('.');
  if (dotParts.length >= 3) {
    return {
      year: dotParts[0],
      month: dotParts[1],
      monthDay: `${dotParts[1]}.${dotParts[2]}`,
    };
  }

  const jpMatch = dateStr.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
  if (jpMatch) {
    const year = jpMatch[1];
    const month = jpMatch[2].padStart(2, '0');
    const day = jpMatch[3].padStart(2, '0');
    return { year, month, monthDay: `${month}.${day}` };
  }

  const yearOnly = dateStr.match(/(\d{4})/)?.[1] || 'OTHER';
  return { year: yearOnly, month: '--', monthDay: '--' };
}
