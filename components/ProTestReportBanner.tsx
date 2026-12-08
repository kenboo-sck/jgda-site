import Link from 'next/link';
import Image from 'next/image';

import campGroupPhoto from '@/images/2026_pro_test/IMG_8968.jpeg';

export default function ProTestReportBanner() {
  return (
    <section className="bg-white pt-10 pb-6">
      <div className="max-w-[1200px] mx-auto px-4 xl:px-0">
        {/* セクションタイトル */}
        <div className="flex items-center gap-4 mb-6">
          <h2 className="text-lg md:text-2xl font-black italic tracking-tight text-[#001f3f] leading-snug uppercase">
            2026 PRO TEST &amp; <span className="text-red-600">CAMP REPORT</span>
          </h2>
          <div className="h-[1px] flex-1 bg-slate-200"></div>
          <span className="text-[10px] font-black text-slate-400 italic uppercase tracking-widest hidden sm:inline">
            Special Report
          </span>
        </div>

        {/* 案内バナーカード */}
        <Link
          href="/pro-test-2026"
          className="group relative flex flex-col md:flex-row bg-[#001f3f] border border-slate-200 border-b-4 border-b-red-600 hover:border-red-600 rounded-sm shadow-xl hover:shadow-2xl overflow-hidden transition-all duration-300"
        >
          {/* 左側：強化合宿集合写真（全員の顔と横断幕が切れないように調整） */}
          <div className="relative md:w-[48%] aspect-[4/3] md:aspect-auto md:min-h-[300px] overflow-hidden bg-slate-900 shrink-0">
            <Image
              src={campGroupPhoto}
              alt="藤井かすみ STEP JUMP TOUR 2026 JGDA強化合宿 集合写真"
              fill
              sizes="(max-width: 768px) 100vw, 580px"
              className="object-cover object-[center_65%] group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              priority
            />
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              <span className="bg-red-600 text-white text-[10px] font-black px-2.5 py-1 tracking-wider uppercase italic rounded-sm shadow">
                Special Report
              </span>
              <span className="bg-[#001f3f]/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-sm shadow">
                2026.12.08
              </span>
            </div>
          </div>

          {/* 右側：案内テキスト＆CTA */}
          <div className="relative flex-1 p-6 md:p-8 text-white flex flex-col justify-between overflow-hidden">
            {/* 背景装飾 */}
            <div className="absolute -top-20 -right-20 w-56 h-56 bg-red-600 rounded-full blur-[90px] opacity-25 group-hover:opacity-40 transition-opacity pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-block bg-red-600 text-white text-[11px] font-black px-2.5 py-0.5 rounded-sm">
                  今季JGDA出場選手 8名合格
                </span>
                <span className="inline-block bg-white/10 text-slate-200 text-[11px] font-bold px-2.5 py-0.5 rounded-sm border border-white/15">
                  強化合宿参加者より 4名合格
                </span>
              </div>

              <h3 className="text-lg md:text-2xl font-black leading-snug mb-3 group-hover:text-red-300 transition-colors">
                2026年度JLPGA最終プロテスト 8名合格！
                <br className="hidden sm:inline" />
                強化合宿・プロテスト合格＆QTレポート
              </h3>

              <p className="text-xs md:text-sm text-slate-200 leading-relaxed mb-4">
                静ヒルズカントリークラブで実施した「JGDA強化合宿」の実施レポートと、2026年度JLPGA最終プロテストに合格した今季JGDA出場選手8名のご紹介、さらにQTファイナルステージでの躍進をお届けします。
              </p>

              <div className="flex flex-wrap gap-2 text-[11px] text-slate-300">
                <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-sm">
                  強化合宿 実施レポート
                </span>
                <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-sm">
                  プロテスト合格 8名紹介
                </span>
                <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-sm">
                  QTファイナル結果
                </span>
              </div>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400 font-bold tracking-widest uppercase">
                JGDA OFFICIAL REPORT
              </span>
              <span className="inline-flex items-center gap-2 text-xs md:text-sm font-black text-white group-hover:text-red-400 transition-colors">
                レポート詳細を見る
                <span className="w-6 h-6 rounded-full bg-red-600 inline-flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </span>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
