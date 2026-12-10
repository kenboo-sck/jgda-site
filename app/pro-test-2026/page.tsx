import { Metadata } from 'next';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { client } from '@/lib/client';

import campGroupPhoto from '@/images/2026_pro_test/IMG_8968.jpeg';
import annaIwanagaImg from '@/images/2026_pro_test/Anna Iwanaga.jpg';
import harukaMorimotoImg from '@/images/2026_pro_test/Haruka Morimoto.jpg';
import mayuWakuiImg from '@/images/2026_pro_test/Mayu Wakui.jpg';
import rikoSakaiImg from '@/images/2026_pro_test/Riko Sakai.jpg';
import rionTakagiImg from '@/images/2026_pro_test/Leon Takagi.jpg';
import yuiYamamotoImg from '@/images/2026_pro_test/Yui Yamamoto.jpg';
import ayakaSugiharaImg from '@/images/2026_pro_test/Ayaka Sugihara.jpg';
import hikariKurodaImg from '@/images/2026_pro_test/Hikari Kuroda.jpg';

export const metadata: Metadata = {
  title: '強化合宿レポート／2026年度JLPGA最終プロテスト合格・QTレポート',
  description:
    '2026年10月実施「藤井かすみ STEP JUMP TOUR 2026 JGDA強化合宿 Supported by GOLFreeWiFi」のレポート、および2026年度JLPGA最終プロテストに合格したJGDA出場選手8名とQTでの躍進をご紹介します。',
  openGraph: {
    title: '強化合宿レポート／2026年度JLPGA最終プロテスト合格・QTレポート | JGDA',
    description:
      '静ヒルズカントリークラブでのJGDA強化合宿レポートと、2026年度JLPGA最終プロテスト合格の8名・QTファイナルステージの活躍を掲載。',
  },
};

export const revalidate = 3600;

interface PassedPlayer {
  rank: string;
  name: string;
  enName: string;
  score: string;
  tournaments: string;
  camp: boolean;
  image: StaticImageData;
}

const PASSED_PLAYERS: PassedPlayer[] = [
  {
    rank: 'T3',
    name: '岩永杏奈',
    enName: 'Anna Iwanaga',
    score: '-8',
    tournaments: '第3戦 門屋組CUP',
    camp: false,
    image: annaIwanagaImg,
  },
  {
    rank: 'T8',
    name: '森本天',
    enName: 'Haruka Morimoto',
    score: '-4',
    tournaments: '第1戦 高麗川、第6戦 西那須野',
    camp: true,
    image: harukaMorimotoImg,
  },
  {
    rank: 'T8',
    name: '和久井麻由',
    enName: 'Mayu Wakui',
    score: '-4',
    tournaments: '第2戦 東京建物 Brillia CUP',
    camp: false,
    image: mayuWakuiImg,
  },
  {
    rank: 'T10',
    name: '酒井理琴',
    enName: 'Riko Sakai',
    score: '-3',
    tournaments: '第4戦 葛城',
    camp: true,
    image: rikoSakaiImg,
  },
  {
    rank: 'T14',
    name: '高木りおん',
    enName: 'Rion Takagi',
    score: '-2',
    tournaments: '第5戦 滋賀',
    camp: true,
    image: rionTakagiImg,
  },
  {
    rank: 'T14',
    name: '山本唯依',
    enName: 'Yui Yamamoto',
    score: '-2',
    tournaments: '第5戦 滋賀',
    camp: false,
    image: yuiYamamotoImg,
  },
  {
    rank: 'T14',
    name: '杉原彩花',
    enName: 'Ayaka Sugihara',
    score: '-2',
    tournaments: '第1戦 高麗川、第4戦 葛城',
    camp: true,
    image: ayakaSugiharaImg,
  },
  {
    rank: 'T19',
    name: '黒田光理',
    enName: 'Hikari Kuroda',
    score: '-1',
    tournaments: '第1戦 高麗川',
    camp: false,
    image: hikariKurodaImg,
  },
];

interface QtHighlight {
  name: string;
  enName: string;
  badge: string;
  highlight: string;
  summary: string;
  image: StaticImageData;
  isTopTier?: boolean;
}

const QT_HIGHLIGHTS: QtHighlight[] = [
  {
    name: '森本天',
    enName: 'Haruka Morimoto',
    badge: 'FINAL 4位（通算-11）',
    highlight: '来季レギュラーツアー前半戦出場権獲得',
    summary:
      'ファーストステージA地区を1位で通過。ファイナルでも第3ラウンド終了時点で単独首位に立ち、通算11アンダーの4位で終えました。来季はレギュラーツアー前半戦での活躍が期待されます。',
    image: harukaMorimotoImg,
    isTopTier: true,
  },
  {
    name: '高木りおん',
    enName: 'Rion Takagi',
    badge: 'FINAL 21位（通算-6）',
    highlight: '来季前半戦の出場圏内を確保',
    summary:
      'ファーストステージA地区を12位で通過。ファイナルでは通算6アンダーの21位に入り、来季前半戦の出場圏内を確保しました。',
    image: rionTakagiImg,
    isTopTier: true,
  },
  {
    name: '和久井麻由',
    enName: 'Mayu Wakui',
    badge: 'FINAL 41位（通算-2）',
    highlight: 'ファーストステージA地区 10位通過',
    summary:
      'ファーストステージA地区を10位で通過し、ファイナルでは通算2アンダーで41位となりました。',
    image: mayuWakuiImg,
  },
  {
    name: '黒田光理',
    enName: 'Hikari Kuroda',
    badge: 'FINAL STAGE 進出',
    highlight: 'ファーストステージA地区 15位通過',
    summary:
      'ファーストステージA地区を15位で通過し、ファイナルステージへ進出しました。',
    image: hikariKurodaImg,
  },
];

const normalizeName = (name: string) =>
  name
    .normalize('NFKC')
    .replace(/[@＠]/g, '')
    .replace(/[\s　\.\u00a0\t\r\n]+/g, '')
    .toLowerCase()
    .trim();

export default async function ProTest2026ReportPage() {
  // microCMSの選手プロフィールと紐付け（取得失敗時はリンクなしで表示）
  const playerIdMap: Record<string, string> = {};
  try {
    let offset = 0;
    const limit = 100;
    while (true) {
      const res = await client.get({
        endpoint: 'players',
        queries: { limit, offset, fields: 'id,name' },
      });
      res.contents.forEach((p: any) => {
        if (p.name) {
          playerIdMap[normalizeName(p.name)] = p.id;
        }
      });
      if (res.contents.length < limit) break;
      offset += limit;
    }
  } catch {
    // 取得失敗時はそのまま続行
  }

  return (
    <main className="bg-white min-h-screen pb-24 font-sans text-slate-900">
      {/* ページヘッダー */}
      <div className="relative bg-[#001f3f] text-white py-16 md:py-24 px-4 border-b-4 border-red-600 overflow-hidden">
        {/* 背景装飾 */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_rgba(255,255,255,0.18),transparent_65%)]"></div>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, transparent, transparent 12px, #000 12px, #000 24px)',
            }}
          ></div>
        </div>
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-red-600 rounded-full blur-[120px] opacity-30 pointer-events-none"></div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="bg-red-600 text-white text-[10px] font-black px-3 py-1 tracking-[0.2em] uppercase italic rounded-sm">
              Special Report
            </span>
            <span className="text-[11px] text-slate-300 font-bold tracking-[0.25em] uppercase italic">
              2026.12.08
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black italic tracking-tight uppercase leading-tight mb-4">
            2026 PRO TEST &amp; <span className="text-red-500">CAMP REPORT</span>
          </h1>
          <p className="text-base md:text-xl font-bold text-slate-100 leading-relaxed max-w-3xl">
            JGDA強化合宿 実施レポート ／ 2026年度JLPGA最終プロテスト合格・QTレポート
          </p>

          {/* ハイライト数値 */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-10 pt-8 border-t border-white/10 max-w-3xl">
            <div className="bg-white/5 border border-white/10 rounded-sm p-4 backdrop-blur-sm">
              <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest mb-1">
                Pro Test Passed
              </p>
              <p className="text-2xl sm:text-4xl font-black italic text-white leading-none">
                8<span className="text-sm sm:text-base font-bold ml-1 not-italic">名</span>
              </p>
              <p className="text-[11px] text-slate-300 mt-1.5 leading-snug">
                今季JGDA出場選手より合格
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-sm p-4 backdrop-blur-sm">
              <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest mb-1">
                From JGDA Camp
              </p>
              <p className="text-2xl sm:text-4xl font-black italic text-white leading-none">
                4<span className="text-sm sm:text-base font-bold ml-1 not-italic">名</span>
              </p>
              <p className="text-[11px] text-slate-300 mt-1.5 leading-snug">
                10月強化合宿参加者より合格
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-sm p-4 backdrop-blur-sm">
              <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest mb-1">
                Training Camp
              </p>
              <p className="text-2xl sm:text-4xl font-black italic text-white leading-none">
                26<span className="text-sm sm:text-base font-bold ml-1 not-italic">名</span>
              </p>
              <p className="text-[11px] text-slate-300 mt-1.5 leading-snug">
                静ヒルズCC強化合宿に参加
              </p>
            </div>
          </div>

          {/* ページ内ナビゲーション */}
          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href="#camp-report"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-red-600 text-white text-xs font-bold tracking-wider rounded-sm border border-white/15 transition-colors"
            >
              <span className="text-red-400 font-mono">01</span> 強化合宿 実施レポート ↓
            </a>
            <a
              href="#pro-test-report"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-red-600 text-white text-xs font-bold tracking-wider rounded-sm border border-white/15 transition-colors"
            >
              <span className="text-red-400 font-mono">02</span> プロテスト合格・QTレポート ↓
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 md:py-20 space-y-28">
        {/* ============================================================
            記事① 強化合宿 実施レポート
           ============================================================ */}
        <section id="camp-report" className="scroll-mt-24">
          <div className="mb-10 border-b border-slate-200 pb-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-[#001f3f] text-white text-[10px] font-black px-2.5 py-1 tracking-[0.2em] uppercase italic rounded-sm">
                Report 01
              </span>
              <span className="text-[10px] font-black text-red-600 tracking-[0.25em] uppercase italic">
                Training Camp Report
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[#001f3f] leading-snug tracking-tight">
              「藤井かすみ STEP JUMP TOUR 2026 JGDA強化合宿 Supported by GOLFreeWiFi」を実施しました
            </h2>
          </div>

          {/* 集合写真 */}
          <figure className="mb-10">
            <div className="relative overflow-hidden rounded-sm shadow-xl border border-slate-200 bg-slate-100">
              <Image
                src={campGroupPhoto}
                alt="藤井かすみ STEP JUMP TOUR 2026 JGDA強化合宿 集合写真（静ヒルズカントリークラブ）"
                className="w-full h-auto block"
                sizes="(max-width: 1024px) 100vw, 1024px"
                priority
              />
            </div>
            <figcaption className="mt-3 flex items-center gap-2 text-xs text-slate-500 font-medium">
              <span className="w-5 h-[2px] bg-red-600 shrink-0"></span>
              <span>
                2026年10月19日（月）〜22日（木）静ヒルズカントリークラブ（茨城県）にて実施されたJGDA強化合宿の集合写真
              </span>
            </figcaption>
          </figure>

          {/* 開催概要バー */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 bg-slate-50 border border-slate-200 rounded-sm p-5">
            <div className="flex items-start gap-3">
              <div className="w-1 h-full min-h-[36px] bg-red-600 shrink-0"></div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date / 日程</p>
                <p className="text-sm font-bold text-[#001f3f] mt-0.5">2026年10月19日（月）〜22日（木）</p>
                <p className="text-xs text-slate-500">4日間</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-1 h-full min-h-[36px] bg-[#001f3f] shrink-0"></div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Venue / 会場</p>
                <p className="text-sm font-bold text-[#001f3f] mt-0.5">静ヒルズカントリークラブ</p>
                <p className="text-xs text-slate-500">茨城県（最終プロテスト本番会場）</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-1 h-full min-h-[36px] bg-[#001f3f] shrink-0"></div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Participants / 参加</p>
                <p className="text-sm font-bold text-[#001f3f] mt-0.5">計26名</p>
                <p className="text-xs text-slate-500">Pre Challenge出場＆第2次予選通過選手</p>
              </div>
            </div>
          </div>

          {/* 本文 */}
          <div className="space-y-6 text-slate-700 leading-loose font-medium text-sm md:text-base mb-12">
            <p>
              一般社団法人 日本プロゴルフ選手育成協会（JGDA）は、2026年10月19日（月）〜22日（木）の4日間、静ヒルズカントリークラブ（茨城県）にて「藤井かすみ STEP JUMP TOUR 2026 JGDA強化合宿 Supported by GOLFreeWiFi」を実施いたしました。
            </p>
            <p>
              本合宿は、11月に同コースで行われるJLPGA最終プロテストを控えた選手が、本番と同じ舞台で実戦的な準備を行えるよう企画したものです。Pre Challengeシリーズ（第4戦 葛城・第5戦 滋賀・第6戦 西那須野）に出場し、JLPGAプロテスト第2次予選を通過した選手を対象に、計26名が参加しました。
            </p>
          </div>

          {/* 主な実施内容 */}
          <div className="mb-12">
            <h3 className="text-lg md:text-xl font-black text-[#001f3f] mb-6 flex items-center gap-3">
              <span className="w-2 h-6 bg-red-600 inline-block"></span>
              主な実施内容
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 border-t-4 border-t-[#001f3f] rounded-sm p-6 shadow-sm">
                <span className="text-xs font-black italic text-red-600 tracking-widest">PROGRAM 01</span>
                <h4 className="text-base font-black text-[#001f3f] mt-2 mb-3 leading-snug">
                  藤井かすみプロによるコース帯同カウンセリング
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  藤井かすみプロがコースに帯同し、選手一人ひとりのプレーを見ながら、コースマネジメントや本番に向けた心構えについて直接アドバイスを行いました。
                </p>
              </div>

              <div className="bg-white border border-slate-200 border-t-4 border-t-[#001f3f] rounded-sm p-6 shadow-sm">
                <span className="text-xs font-black italic text-red-600 tracking-widest">PROGRAM 02</span>
                <h4 className="text-base font-black text-[#001f3f] mt-2 mb-3 leading-snug">
                  3日間のスコア集計による模擬演習
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  最終プロテストと同じコースで、本番を想定したラウンドを3日間実施しました。（4日目は通常練習ラウンドとしました）
                </p>
              </div>

              <div className="bg-white border border-slate-200 border-t-4 border-t-[#001f3f] rounded-sm p-6 shadow-sm">
                <span className="text-xs font-black italic text-red-600 tracking-widest">PROGRAM 03</span>
                <h4 className="text-base font-black text-[#001f3f] mt-2 mb-3 leading-snug">
                  コンディショニングケア
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  専門トレーナーによる施術の時間を設け、大会期間を見据えた身体のケアを行いました。
                </p>
              </div>
            </div>
          </div>

          {/* 合宿の成果 */}
          <div className="bg-[#001f3f] text-white rounded-sm p-6 md:p-8 border-l-4 border-red-600 shadow-lg mb-10">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-black text-red-400 tracking-[0.25em] uppercase italic">
                Results of the Camp
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-black mb-4">合宿の成果</h3>
            <p className="text-sm md:text-base text-slate-200 leading-loose mb-5">
              本合宿に参加した選手のうち、
              <strong className="text-white font-black">森本天選手</strong>、
              <strong className="text-white font-black">酒井理琴選手</strong>、
              <strong className="text-white font-black">杉原彩花選手</strong>、
              <strong className="text-white font-black">高木りおん選手</strong>
              の4名が、2026年度JLPGA最終プロテストに合格いたしました。本番と同じ会場で積み重ねた準備が、合格という形で実を結びました。
            </p>
            <div className="bg-white/5 border border-white/10 rounded-sm p-4 text-xs md:text-sm text-slate-200 leading-relaxed">
              <p>
                なお、高木りおん選手の合格は日刊スポーツ（2026年11月7日掲載）でも取り上げられ、Yahoo!ニュースにも配信されました。
              </p>
              <p className="mt-2.5">
                <a
                  href="https://www.nikkansports.com/sports/golf/news/202611070000926.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-red-300 hover:text-white underline underline-offset-4 transition-colors"
                >
                  <span>記事：日刊スポーツ</span>
                  <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </p>
            </div>
          </div>

          {/* 御礼 */}
          <div className="bg-slate-50 border border-slate-200 rounded-sm p-6 text-sm md:text-base text-slate-700 leading-loose font-medium">
            本合宿の開催にあたり、ご協賛を賜りました<strong className="text-[#001f3f]">GOLFreeWiFi（株式会社Knomak）</strong>様、<strong className="text-[#001f3f]">ご協賛各社</strong>様、ならびに会場をご提供いただきました<strong className="text-[#001f3f]">静ヒルズカントリークラブ</strong>様に、心より御礼申し上げます。
          </div>
        </section>

        {/* ============================================================
            記事② プロテスト合格・QTレポート
           ============================================================ */}
        <section id="pro-test-report" className="scroll-mt-24">
          <div className="mb-10 border-b border-slate-200 pb-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-red-600 text-white text-[10px] font-black px-2.5 py-1 tracking-[0.2em] uppercase italic rounded-sm">
                Report 02
              </span>
              <span className="text-[10px] font-black text-[#001f3f] tracking-[0.25em] uppercase italic">
                Pro Test &amp; QT Report
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[#001f3f] leading-snug tracking-tight">
              2026年度JLPGA最終プロテスト　今季のJGDA大会出場選手8名が合格
            </h2>
          </div>

          <p className="text-slate-700 leading-loose font-medium text-sm md:text-base mb-12">
            11月に静ヒルズカントリークラブ（茨城県）で行われた2026年度JLPGA最終プロテストにおいて、合格者21名のうち、今季「藤井かすみ STEP JUMP TOUR 2026」に出場した選手8名が合格いたしました。このうち4名は、10月の強化合宿にも参加した選手です。
          </p>

          {/* 合格選手8名 フォトカードグリッド */}
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-lg md:text-xl font-black italic uppercase tracking-tight text-[#001f3f]">
                2026 PRO TEST <span className="text-red-600">PASSERS (8 PLAYERS)</span>
              </h3>
              <div className="h-[1px] flex-1 bg-slate-200"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PASSED_PLAYERS.map((player) => {
                const playerId = playerIdMap[normalizeName(player.name)];
                const cardInner = (
                  <>
                    <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                      <Image
                        src={player.image}
                        alt={`2026年度JLPGA最終プロテスト合格 ${player.name}選手`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                      {/* 順位・スコアバッジ */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="bg-[#001f3f]/90 text-white text-xs font-black italic px-2.5 py-1 rounded-sm shadow">
                          {player.rank}
                        </span>
                        <span className="bg-white/95 text-[#001f3f] text-xs font-black px-2 py-1 rounded-sm shadow">
                          {player.score}
                        </span>
                      </div>
                      {/* 強化合宿参加バッジ */}
                      {player.camp && (
                        <div className="absolute top-3 right-3">
                          <span className="bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded-sm shadow">
                            強化合宿参加
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          {player.enName}
                        </p>
                        <h4 className="text-lg font-black text-[#001f3f] group-hover:text-red-600 transition-colors mt-0.5">
                          {player.name}
                          <span className="text-xs font-bold text-slate-500 ml-1">選手</span>
                        </h4>
                      </div>
                      <div className="mt-3 pt-3 border-t border-slate-100">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                          今季出場したJGDA大会
                        </p>
                        <p className="text-xs font-bold text-slate-700 leading-snug">
                          {player.tournaments}
                        </p>
                        {playerId && (
                          <p className="mt-2 text-[11px] font-bold text-red-600 inline-flex items-center gap-1">
                            選手プロフィールを見る <span>→</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </>
                );

                if (playerId) {
                  return (
                    <Link
                      key={player.name}
                      href={`/players/${playerId}`}
                      className="group flex flex-col border border-slate-200 hover:border-[#001f3f] rounded-sm overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white"
                    >
                      {cardInner}
                    </Link>
                  );
                }

                return (
                  <div
                    key={player.name}
                    className="group flex flex-col border border-slate-200 rounded-sm overflow-hidden shadow-md bg-white"
                  >
                    {cardInner}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 合格者一覧テーブル */}
          <div className="mb-10 overflow-x-auto border border-slate-200 rounded-sm shadow-sm">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#001f3f] text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-black">順位</th>
                  <th className="py-3.5 px-4 font-black">選手名</th>
                  <th className="py-3.5 px-4 font-black text-center">スコア</th>
                  <th className="py-3.5 px-4 font-black">今季出場したJGDA大会</th>
                  <th className="py-3.5 px-4 font-black text-center">強化合宿</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {PASSED_PLAYERS.map((player) => {
                  const playerId = playerIdMap[normalizeName(player.name)];
                  return (
                    <tr
                      key={player.name}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-3.5 px-4 font-black italic text-[#001f3f]">
                        {player.rank}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#001f3f]">
                        {playerId ? (
                          <Link
                            href={`/players/${playerId}`}
                            className="hover:text-red-600 underline decoration-slate-300 hover:decoration-red-600 underline-offset-4 transition-colors"
                          >
                            {player.name}
                          </Link>
                        ) : (
                          player.name
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-black text-center text-red-600">
                        {player.score}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 font-medium">
                        {player.tournaments}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {player.camp ? (
                          <span className="inline-block bg-red-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-sm">
                            参加
                          </span>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* お祝いメッセージ */}
          <div className="bg-red-50/70 border border-red-100 border-l-4 border-l-red-600 rounded-sm p-6 mb-20">
            <p className="text-sm md:text-base font-bold text-[#001f3f] leading-loose">
              合格された皆様、誠におめでとうございます。JGDAの大会での経験が、夢への一歩につながったことを大変うれしく思います。
            </p>
          </div>

          {/* その先の舞台へ ― QTでも躍進 */}
          <div>
            <div className="mb-8">
              <p className="text-[10px] font-black text-red-600 tracking-[0.25em] uppercase italic mb-2">
                Qualifying Tournament
              </p>
              <h3 className="text-2xl md:text-3xl font-black text-[#001f3f] tracking-tight">
                その先の舞台へ ― QTでも躍進
              </h3>
              <div className="w-14 h-[3px] bg-red-600 mt-4"></div>
            </div>

            <p className="text-slate-700 leading-loose font-medium text-sm md:text-base mb-10">
              プロテスト合格後、選手たちは来季のツアー出場順位を決めるクォリファイングトーナメント（QT）に臨みました。ファーストステージ（11月24日〜27日・全国3地区）を経て、ファイナルステージは12月1日〜4日に岡山県のJFE瀬戸内海ゴルフ倶楽部で行われました。来季前半戦の出場権は、30位台前半が目安とされています。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {QT_HIGHLIGHTS.map((item) => {
                const playerId = playerIdMap[normalizeName(item.name)];
                return (
                  <div
                    key={item.name}
                    className={`rounded-sm border overflow-hidden shadow-md flex flex-col sm:flex-row bg-white ${
                      item.isTopTier
                        ? 'border-[#001f3f] border-l-4 border-l-red-600'
                        : 'border-slate-200 border-l-4 border-l-[#001f3f]'
                    }`}
                  >
                    <div className="relative w-full sm:w-36 aspect-[4/3] sm:aspect-auto sm:min-h-[180px] shrink-0 bg-slate-100">
                      <Image
                        src={item.image}
                        alt={`${item.name}選手`}
                        fill
                        sizes="(max-width: 640px) 100vw, 144px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span
                            className={`text-[11px] font-black px-2.5 py-0.5 rounded-sm ${
                              item.isTopTier
                                ? 'bg-red-600 text-white'
                                : 'bg-[#001f3f] text-white'
                            }`}
                          >
                            {item.badge}
                          </span>
                        </div>
                        <h4 className="text-lg font-black text-[#001f3f] mb-1">
                          {playerId ? (
                            <Link
                              href={`/players/${playerId}`}
                              className="hover:text-red-600 transition-colors"
                            >
                              {item.name}選手
                            </Link>
                          ) : (
                            <>{item.name}選手</>
                          )}
                        </h4>
                        <p className="text-xs font-bold text-red-600 mb-2.5">
                          {item.highlight}
                        </p>
                        <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* フッターナビゲーション */}
        <div className="pt-10 border-t-2 border-[#001f3f] flex justify-between items-center">
          <Link
            href="/news"
            className="group inline-flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[#001f3f] hover:text-red-600 transition-colors uppercase"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to News List
          </Link>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[#001f3f] hover:text-red-600 transition-colors uppercase"
          >
            Home <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
