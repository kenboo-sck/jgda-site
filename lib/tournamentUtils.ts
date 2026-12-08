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
 * 開催日文字列（「2026.10.19」「2027/04/16」「2027-04-16」「2026年10月19日（月）〜22日（木）」など）から
 * 年・月・日・ソート用タイムスタンプを安全に抽出する。
 */
export function parseTournamentDateParts(dateStr?: string): {
  year: string;
  monthDay: string;
  month: string;
  timestamp: number;
} {
  if (!dateStr) return { year: 'OTHER', monthDay: '--', month: '--', timestamp: 0 };

  // 全角数字・記号を半角に正規化
  const normalized = dateStr.normalize('NFKC').trim();

  // パターン1: YYYY.MM.DD / YYYY/MM/DD / YYYY-MM-DD
  const sepMatch = normalized.match(/(\d{4})\s*[.\/-]\s*(\d{1,2})\s*[.\/-]\s*(\d{1,2})/);
  if (sepMatch) {
    const year = sepMatch[1];
    const month = sepMatch[2].padStart(2, '0');
    const day = sepMatch[3].padStart(2, '0');
    return {
      year,
      month,
      monthDay: `${month}.${day}`,
      timestamp: new Date(Number(year), Number(month) - 1, Number(day)).getTime(),
    };
  }

  // パターン2: YYYY年MM月DD日
  const jpMatch = normalized.match(/(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/);
  if (jpMatch) {
    const year = jpMatch[1];
    const month = jpMatch[2].padStart(2, '0');
    const day = jpMatch[3].padStart(2, '0');
    return {
      year,
      month,
      monthDay: `${month}.${day}`,
      timestamp: new Date(Number(year), Number(month) - 1, Number(day)).getTime(),
    };
  }

  // パターン3: YYYY年MM月 / YYYY.MM / YYYY/MM / YYYY-MM（日が未定の場合）
  const ymMatch = normalized.match(/(\d{4})\s*(?:年|[.\/-])\s*(\d{1,2})/);
  if (ymMatch) {
    const year = ymMatch[1];
    const month = ymMatch[2].padStart(2, '0');
    return {
      year,
      month,
      monthDay: `${month}.--`,
      timestamp: new Date(Number(year), Number(month) - 1, 28).getTime(),
    };
  }

  // パターン4: 年のみ
  const yearOnly = normalized.match(/(\d{4})/)?.[1] || 'OTHER';
  return {
    year: yearOnly,
    month: '--',
    monthDay: 'TBD',
    timestamp: yearOnly !== 'OTHER' ? new Date(Number(yearOnly), 11, 31).getTime() : 0,
  };
}
