import crypto from 'crypto';
import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

const safeCompare = (a: string, b: string): boolean => {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
};

export async function POST(request: NextRequest) {
  const secret = process.env.MICROCMS_WEBHOOK_SECRET;

  if (!secret) {
    console.error('[revalidate] MICROCMS_WEBHOOK_SECRET is not configured.');
    return NextResponse.json(
      { message: 'Webhook secret is not configured on the server.' },
      { status: 500 }
    );
  }

  const rawBody = await request.text();

  // 1. microCMS 公式署名ヘッダー (X-MICROCMS-Signature) の検証
  const signature = request.headers.get('x-microcms-signature');
  // 2. フォールバック：クエリパラメータ (?secret=...) またはカスタムヘッダーでの検証
  const querySecret = request.nextUrl.searchParams.get('secret');
  const headerSecret = request.headers.get('x-revalidate-secret');

  let isAuthorized = false;

  if (signature) {
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(rawBody)
      .digest('hex');
    isAuthorized = safeCompare(signature, expectedSignature);
  } else if (querySecret) {
    isAuthorized = safeCompare(querySecret, secret);
  } else if (headerSecret) {
    isAuthorized = safeCompare(headerSecret, secret);
  }

  if (!isAuthorized) {
    return NextResponse.json({ message: 'Invalid signature or secret.' }, { status: 401 });
  }

  let payload: { api?: string; id?: string } = {};
  if (rawBody) {
    try {
      payload = JSON.parse(rawBody);
    } catch {
      // 空ボディや非JSONでも全体の再検証にフォールバック
    }
  }

  const api = payload.api;
  const id = payload.id;
  const revalidatedPaths: string[] = [];

  const markPath = (path: string, type?: 'page' | 'layout') => {
    if (type) {
      revalidatePath(path, type);
    } else {
      revalidatePath(path);
    }
    revalidatedPaths.push(path);
  };

  switch (api) {
    case 'slider':
      markPath('/');
      break;

    case 'news':
      markPath('/');
      markPath('/news');
      if (id) markPath(`/news/${id}`);
      markPath('/sitemap.xml');
      break;

    case 'tournament':
      markPath('/');
      markPath('/about');
      markPath('/entry');
      markPath('/entry/[id]', 'page');
      markPath('/results');
      markPath('/results/[id]', 'page');
      markPath('/spectate');
      markPath('/spectate/[id]', 'page');
      break;

    case 'players':
      markPath('/');
      markPath('/about');
      markPath('/players');
      markPath('/pro-test-2026');
      if (id) markPath(`/players/${id}`);
      markPath('/sitemap.xml');
      break;

    case 'videos':
      markPath('/');
      markPath('/videos');
      markPath('/photos');
      markPath('/photos/[id]', 'page');
      break;

    default:
      // テスト送信や未知のAPIの場合はサイト全体を再検証
      markPath('/', 'layout');
      break;
  }

  return NextResponse.json({
    revalidated: true,
    api: api || 'all',
    id: id || null,
    paths: revalidatedPaths,
    timestamp: new Date().toISOString(),
  });
}
