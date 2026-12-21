import Script from "next/script";
import { gaMeasurementId } from "@/config/site";

/**
 * Google アナリティクス 4（GA4）の計測タグ。
 *
 * ■ いつ出るか
 *   測定ID（G-から始まる文字列）があるときだけ、このタグを出します。
 *   測定IDは src/config/site.ts の gaMeasurementId にあります。
 *   ⚠ ローカルの npm run dev でも計測されます。本番と混ぜたくないときは
 *     .env.local に NEXT_PUBLIC_GA_ID="" と書いてください。
 *
 * ■ ページの移動をどう数えるか
 *   このサイトはページを移るときに読み込み直さない作りなので、
 *   GA4の「拡張計測機能 → ブラウザの履歴イベントに基づくページビュー」で数えています
 *   （GA4の既定で入っています）。ここで手動の page_view は送っていません。
 *
 * ■ 注意
 *   GA4はCookieを使います。プライバシーの案内を出す場合は、このタグのことも書いてください。
 */
export function Analytics() {
  if (!gaMeasurementId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaMeasurementId}');`}
      </Script>
    </>
  );
}
