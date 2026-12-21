import Script from "next/script";
import { gaMeasurementId } from "@/config/site";

/**
 * Google アナリティクス 4（GA4）の計測タグ。
 *
 * ■ いつ出るか
 *   ビルドのときに環境変数 NEXT_PUBLIC_GA_ID（G-から始まる測定ID）が渡されているときだけ、
 *   このタグを出します。渡されていなければ何も出しません（ローカルの npm run dev では
 *   .env.local に書かない限り計測されません）。
 *   測定IDは .github/workflows/deploy.yml の「Build (static export)」の env にあります。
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
