/**
 * =========================================================
 * GUILD Farm サイト設定
 * =========================================================
 * 問い合わせ先・SNS・住所・価格など「文章ではない設定値」はすべてこのファイルに集約しています。
 * 導線を変えたいときは、基本的にこのファイルだけを編集すれば済みます。
 */

export const siteConfig = {
  name: "GUILD Farm",

  /** <title> に入る文字列 */
  title: "GUILD Farm｜暮らしの中に、農がある。",

  /** 検索結果・SNSシェア時の説明文（120文字前後が目安） */
  description:
    "愛媛・松山のシェアハウスに住んで、農のある暮らしを5泊6日から1ヶ月。仕事や暮らしを続けながらでも、まとまった時間を使ってでも。個室と共用キッチン、畑に関わる時間、地域の人とのつながり。移住を決める前に、暮らしから試せる場所です。",

  /**
   * 本番URL。独自ドメインを取ったら下の既定値を差し替えてください（OGP・JSON-LDの絶対URL生成に使用）。
   * ビルド時に環境変数 NEXT_PUBLIC_SITE_URL があれば、そちらが優先されます
   * （GitHub Pages のプレビュー公開のように、サブパス付きURLで配信するとき用）。
   */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://guild-farm.vercel.app",

  /** SNSシェア画像（public/og.jpg） */
  ogImage: "/og.jpg",

  keywords: [
    "GUILD Farm",
    "シェアハウス",
    "愛媛",
    "松山",
    "道後",
    "移住",
    "二拠点生活",
    "リモートワーク",
    "農のある暮らし",
    "1ヶ月滞在",
  ],

  location: {
    region: "愛媛県松山市",
    /** 建物の住所（チラシに記載済みのため公開可） */
    address: "愛媛県松山市道後今市1-27",
    /** エリアの呼び方 */
    area: "道後エリア",
    note: "道後エリアにあります。周辺のことは、お問い合わせ時にご案内しています。",
    /** 最寄り駅までの徒歩時間（確認済みの事実） */
    stationWalk: "駅まで徒歩5分",
    /** 周辺の様子（確認済みの事実） */
    nearby: "徒歩圏内にスーパーや飲食店",
  },

  /**
   * 料金。
   * ・price.monthly / monthlyPriceText は 1ヶ月滞在の金額（既存の表示箇所で使用中）。
   * ・price.plans が2つの滞在プランの正となる値です。金額を表示してよいのは
   *   /plans/ だけです（src/content/plans.ts の表記も合わせて直してください）。
   * 内訳（光熱費・Wi-Fi）や初期費用は未確定のため、サイトには書きません。
   * 食事と現地交通費は実費です（/plans/ の本文に明記しています）。
   */
  price: {
    monthly: 85300,
    note: "目安",
    plans: {
      /** 1ヶ月滞在 */
      month: {
        label: "1ヶ月滞在",
        price: 85300,
        /** 滞在先の呼称は「今市シェアハウス（道後エリア）」で全ページ統一しています */
        stay: "今市シェアハウス（道後エリア）",
        /** 2026-12-21 追加。「GUILD Farm 1ヶ月滞在 お申し込み」フォーム */
        applyFormUrl:
          "https://docs.google.com/forms/d/e/1FAIpQLSe3F0OmAygvoKgLYH_IwclZFA-fE7YOY8L5rxkeqiXkcnLTxQ/viewform",
      },
      /** 5泊6日 */
      week: {
        label: "5泊6日",
        price: 58300,
        stay: "三津浜エリアの宿",
        capacity: "1〜5名",
        note: "月曜イン・土曜アウト。週の限定はなし（空き状況による）",
        /** 2026-12-21 追加。「GUILD Farm 5泊6日 お申し込み」フォーム */
        applyFormUrl:
          "https://docs.google.com/forms/d/e/1FAIpQLSePuFGYHV6y0saCr_5sz4vJ-h1HejhNPMdG5U6ttBBweWRbOQ/viewform",
      },
      /**
       * 梅津寺宿の一棟貸し。
       * **2名さままで一棟 38,500円**（1泊あたり）。
       * **3名さまから お一人1泊 +5,800円**（2026-12-04 改定。Airbnbと同じにそろえた）。
       * ~~2026-11-10〜12-04：4名さままで一律38,500円~~ / ~~それ以前：2名から1名につき+8,800円~~
       * 清掃費 8,000円は宿泊料とは別です。
       * **2泊・3泊は宿泊料20%引き**（2名で2泊 61,600円／3泊 92,400円・2026-12-04 追加）。
       *   追加人数料金も含めた宿泊料の全体にかける。
       *   公式サイトと申込フォームだけの料金です。Airbnbには連泊割の仕組みがありません。
       *   ⚠ この割引をAirbnbの出品文・メッセージに書いてはいけません（Airbnbのポリシー違反になります）。
       * 2026-11-23 改定：曜日の限定をやめ、連泊は3泊まで。
       * チェックインは14時〜19時。年末年始（12/28〜1/7）は毎年お休み。
       */
      night: {
        label: "梅津寺宿 一棟貸し",
        price: 38500,
        extraGuest: 5800,   // 3名さまから、お一人1泊につき
        extraGuestFrom: 3,  // 何名さまから加算するか
        cleaning: 8000,
        stay: "GUILD Farm 梅津寺宿（松山市梅津寺町）",
        capacity: "4名まで（2名さままで同額）",
        note: "曜日の限定なし・連泊は3泊まで。14時〜19時イン、10時アウト。年末年始（12/28〜1/7）休み",
        /** 2026-12-21：短縮URL（forms.gle/9jmZhGb3qEY9QPPG9）から正式URLに置き換えました。
         *   行き先は同じ「GUILD Farm 梅津寺宿 一棟貸し お申し込み」フォームです。 */
        applyFormUrl:
          "https://docs.google.com/forms/d/e/1FAIpQLSfHSEd3lvc9lBujsfRw_nsUT_-pg4vEFj1Ur089RzVS5QH9dg/viewform",
      },
      /** 滞在先のグレードアップ（1ヶ月滞在向け・部屋による追加料金） */
      upgrade: {
        area: "三津浜地区",
        extra: [25000, 35000],
      },
    },
  },

  contact: {
    /**
     * 画面に出る連絡先。
     * ⚠ 2026-11-10 変更：以前は guildfarm.dogo@gmail.com でしたが、
     *   そちらは誰も見ていない可能性があり、申し込みの通知が届くのは info@ なので、
     *   サイト上の連絡先を info@guild853.com に統一しました。
     */
    email: "info@guild853.com",
    /** 相談のメールの件名に自動で入る文字列 */
    subject: "GUILD Farmの滞在について",
    /**
     * 「相談する」CTAの行き先。
     * 入っていればサイト内の相談CTAは全てそのURLへ、空ならメール（mailto:）に飛びます。
     * ⚠ 2026-11-10：お問い合わせ・ご相談フォームに切り替えました（松井さんの指示）。
     *   メールだと届く先が分かれてしまうため、フォームに一本化しています。
     */
    formUrl: "https://forms.gle/wqWMrwCuGeK8z5vH7",

    /**
     * ---- 申し込み導線（「滞在を申し込む」CTA の行き先） ----
     *
     * ⚠ 2026-12-21：ここに入れていた 1ヶ月滞在のGoogleフォームは、
     *   受付を終了していました（開くと「このフォームは受付を終了しました」）。
     *   いまは申し込みフォームがプランごとに3本あるため、1本のURLでは足りません。
     *   サイト共通の「滞在を申し込む」は、プランを選べる /plans/#compare へ送り、
     *   実際のフォームは price.plans.week / month / night の applyFormUrl から開きます。
     *   → applyHref（このファイルの下のほう）を見てください。
     */
  },

  social: {
    instagram: {
      handle: "@guildfarm.dogo",
      url: "https://www.instagram.com/guildfarm.dogo/",
    },
    /**
     * 松井さんのnote（/owner/ の末尾からだけリンクしています）。
     * ⚠ Instagram のプロフィール経由のリダイレクトURLは使いません。
     * ⚠ noteの記事内容を /owner/ の本文・年表・思想へ持ち込まないでください。
     */
    note: {
      handle: "@guild853",
      url: "https://note.com/guild853",
    },
    /**
     * LINE公式アカウント（2026-12-23 追加）。
     *
     * ベーシックID @jqa2753u。url は「友だち追加」の公開ページです。
     * パソコンで開くとQRコード、スマホで開くとLINEアプリが立ち上がります。
     * ⚠ page.line.me のあとに @ は付けません（@ を付けると404になります）。
     *
     * 使いどころ：迷っている方の相談の入口。
     * メール・フォームは「申し込みの手続き」、LINEは「決める前の相談」です。
     */
    line: {
      handle: "@jqa2753u",
      url: "https://page.line.me/jqa2753u",
      /** ボタンに出す文言 */
      label: "LINEで相談する",
      /** 返信の目安。LINE公式アカウントの運用として松井さんが返します */
      reply: "翌日までにお返事します",
    },
  },

  /** 相談CTAの文言（「入居」は使いません） */
  ctaLabel: "滞在について相談する",
  /** 画面が狭いとき（スマホのヘッダー・固定バー）に使う短縮版 */
  ctaLabelShort: "相談する",
  /**
   * 申し込みボタンの文言。
   * ヘッダー・スマホ固定バー・フッター・/plans/・/flow/ の主CTAが使います。
   * 行き先は applyHref（Googleフォーム・外部サイト）です。
   */
  /** ⚠ 2026-12-21：行き先がGoogleフォームから /plans/ に変わったので、
   *   「滞在を申し込む」→「プランを選んで申し込む」に変更（松井さんの指示）。
   *   文字が4つ増えたぶん、PCナビの横並びの下限を 1160px → 1220px に上げています。 */
  applyCtaLabel: "プランを選んで申し込む",
  /** 申し込みボタンの短縮版（スマホのヘッダー） */
  applyCtaLabelShort: "申し込む",
  /** 申し込みCTAの近くに小さく添える補足。
   *  ⚠ 2026-12-21 変更：行き先が /plans/ になったため「Googleフォームが開きます」から差し替え。
   *  プランごとのフォームを開くボタンの側では applyFormNote を使ってください。 */
  applyNote: "プランごとの申し込みフォームへご案内します",
  /** プランごとの申し込みボタン（/plans/）の下に添える補足 */
  applyFormNote: "Googleフォームが開きます",
} as const;

/**
 * サイト内すべてのCTAボタンのリンク先。
 * siteConfig.contact.formUrl が入っていればフォーム、空ならメール。
 */
export const contactHref: string =
  siteConfig.contact.formUrl ||
  `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    siteConfig.contact.subject,
  )}`;

/**
 * 「滞在を申し込む」ボタンのリンク先。
 *
 * ⚠ 2026-12-21 変更：申し込みフォームがプランごとに3本に分かれたため、
 *   サイト共通のボタンは外部フォームではなく /plans/ の比較セクション（#compare）へ送ります。
 *   そこから下に 5泊6日・1ヶ月・梅津寺宿 それぞれの申し込みボタンが並びます。
 *   実際のGoogleフォームのURLは applyFormHref にまとめてあります。
 */
export const applyHref: string = "/plans/#compare";

/** プランごとの申し込みフォーム（外部サイト・Googleフォーム）。 */
export const applyFormHref = {
  week: siteConfig.price.plans.week.applyFormUrl,
  month: siteConfig.price.plans.month.applyFormUrl,
  night: siteConfig.price.plans.night.applyFormUrl,
} as const;

/**
 * Google アナリティクス 4 の測定ID（G-から始まる文字列）。
 *
 * 2026-12-21 に設定。Googleアカウント takohan31 の
 * アカウント「一般社団法人GUILD」> プロパティ「GUILD Farm 公式サイト」。
 * ストリームは https://ehimefarm.guild853.com の1本だけです。
 *
 * 測定IDはページのソースに出る公開の値なので、ここに直接書いて問題ありません
 * （秘密の鍵ではありません）。
 * 空文字にすると計測タグを出しません（src/components/Analytics.tsx）。
 * ビルドのときに環境変数 NEXT_PUBLIC_GA_ID を渡すと、そちらが優先されます。
 */
export const gaMeasurementId: string =
  process.env.NEXT_PUBLIC_GA_ID ?? "G-XPKN4LND91";

/**
 * 「LINEで相談する」ボタンのリンク先（外部サイト）。
 */
export const lineHref: string = siteConfig.social.line.url;

/**
 * 英語で読むためのリンク（Google翻訳）。
 *
 * ■ なぜ翻訳ページなのか（2026-12-23）
 *   英語のページを別に作ると、日本語を直すたびに2か所を直すことになり、
 *   そのうち中身がずれます。いまは英語の問い合わせがまだ少ないので、
 *   Googleの翻訳ページへ送る形にしています。ページを増やさず、
 *   日本語を直せば英語も自動で追いつきます。
 *
 * ■ 仕組み
 *   ehimefarm.guild853.com → ehimefarm-guild853-com.translate.goog
 *   （ドメインの「.」を「-」に置き換えるのがGoogleの決まりです）
 *   _x_tr_sl=ja（元の言語）/ _x_tr_tl=en（訳す言語）/ _x_tr_hl=en（画面の言語）
 *
 * ⚠ 機械翻訳なので、言い回しは完全ではありません。
 *   申し込みフォーム（Googleフォーム）はこの翻訳の外なので、日本語のまま開きます。
 *   そのことは /flow/ のよくある質問に書いています。
 * ⚠ 本番ドメインを変えたら、ここの文字列も合わせて直してください。
 */
export const translateHref: string =
  "https://ehimefarm-guild853-com.translate.goog/?_x_tr_sl=ja&_x_tr_tl=en&_x_tr_hl=en";

/** ヘッダー・フッターに出す英語リンクの文言 */
export const translateLabel = "English";

/**
 * 空き状況カレンダー（Googleカレンダーの埋め込み）。
 *
 * ■ 何を出しているか（2026-12-23）
 *   予約台帳（Googleスプレッドシート）とつながった
 *   **公開用のカレンダー**を埋め込んでいます。
 *   予定の名前は「ご予約済み」だけで、**お客さまのお名前は出ません**。
 *
 * ⚠ マイページに出ている予約カレンダーは、そのままでは埋め込めません。
 *   あちらは松井さんご本人のカレンダーで、予定の名前にお客さまのお名前が
 *   入っています（例「【梅津寺宿】〇〇 さま　大人2名（1泊）」）。
 *   公開すると宿泊者のお名前が誰でも見られる状態になるため、
 *   お名前の入らない公開用カレンダーを別に作って、そちらを出しています。
 *
 * ■ 止めかた
 *   calendarId を空文字にすると、サイトからカレンダーの節ごと消えます。
 */
export const availability: { calendarId: string; timeZone: string } = {
  /**
   * 公開用カレンダーのID。空にすると /plans/ のカレンダーの節を出しません。
   *
   * 2026-12-23 作成。Googleカレンダー「GUILD Farm 空き状況（公開用）」。
   * 中身は予約台帳のプログラム（空き状況.gs）が1時間おきに作り直しています。
   * 入る予定は「【梅津寺宿】ご予約済み」「【三津浜】ご予約済み」だけで、お名前は入りません。
   * このIDは一般公開しているカレンダーのものなので、ここに書いて問題ありません。
   */
  calendarId:
    "86fed3388d10129cf5e50a5fe36d2c086c0ea6da46757f507a14c485e04d92ea@group.calendar.google.com",
  /** 表示する時間帯 */
  timeZone: "Asia/Tokyo",
};

/** 「85,300円」のように、カンマ区切りの金額文字列を作ります */
export const monthlyPriceText = `${siteConfig.price.monthly.toLocaleString("ja-JP")}円`;

/**
 * ヘッダー・フッター共通のナビゲーション。順番を変えるとそのまま表示順が変わります。
 * ・label … 日本語ラベル（メニューの主役）
 * ・en    … 併記する英字ラベル（.label-en で小さく添える）
 * ・href  … next.config.ts の trailingSlash: true に合わせて末尾スラッシュ付きで書きます
 */
export const navItems = [
  { label: "GUILD Farmとは", en: "About", href: "/about/" },
  { label: "オーナー松井のご紹介", en: "Owner", href: "/owner/" },
  { label: "暮らし・過ごし方", en: "Life", href: "/life/" },
  { label: "プラン・料金", en: "Plans", href: "/plans/" },
  { label: "滞在までの流れ", en: "Flow", href: "/flow/" },
  /**
   * 滞在者の声（/voices/）。
   *
   * ■ なぜ末尾に置いているか（2026-09-16）
   *   ナビの並びは「GUILD Farmとは（何か）→ 松井（誰か）→ 暮らし（どう過ごすか）
   *   → 料金 → 申し込み方」という検討の順番になっています。
   *   「オーナー松井のご紹介」の直後に入れると読みの流れとしては自然ですが、
   *   /voices/ はいま確認済みの3つの言葉だけのページなので、
   *   検討の本線の途中に置くと、中身の少なさが目立ちます。
   *   補足として末尾に置き、体験ストーリーが増えた段階で
   *   「オーナー松井のご紹介」の後ろへ移すのが素直です（そのときはここの1行を動かすだけ）。
   *
   * ⚠ PCナビはこれで6項目になります。横並びで収まる下限が実測で約1160pxだったため、
   *   SiteHeader の切替は lg ではなく min-[1160px] にしてありました（2026-09-16 QA）。
   *   2026-12-21、申し込みボタンの文言が4文字長くなったので min-[1220px] に上げています。
   *   項目や文言を増やすときは、SiteHeader のその数値も合わせて見直してください。
   */
  { label: "滞在者の声", en: "Voices", href: "/voices/" },
] as const;
