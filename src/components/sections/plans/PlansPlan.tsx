import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaButton } from "@/components/ui/CtaButton";
import { TextLink } from "@/components/ui/TextLink";
import { plansPhotos } from "@/components/sections/plans/photos";
import type { PlansLink, PlansPhotoKey } from "@/content/plans";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * 02 / 03　プランごとの詳しい内容。/plans/ 専用。
 *
 * 5泊6日プラン（plans.week）と1ヶ月プラン（plans.month）で同じ部品を使います。
 * 並べる順番は「プラン名 → 料金 → 滞在先 → 何をする1週間・1ヶ月か → 受け入れの条件」です
 * （指示書12: プラン名 → 滞在期間 → 料金 → 内容）。
 *
 * ⚠ 曜日別のスケジュールは書きません。過ごし方の全文は /life/ の担当です（指示書6・18）。
 *   このセクションは概要までにして、末尾のリンクで /life/ へ送ります。
 * ⚠ 金額は目立たせますが、大きくしすぎません（指示書12）。
 *
 * ■ 文章 … src/content/plans.ts の week / month
 * ■ 写真 … src/components/sections/plans/photos.ts の対応表
 *   ※ 三津浜の宿の写真は素材にありません。5泊6日プランには畑の写真を当てています
 *     （宿の写真としては使っていません。追加撮影推奨・pending-facts C-1）。
 */

/** 1ヶ月プランだけが持つ「部屋の変更（相談可）」のブロック */
export type PlanRoomChange = {
  title: string;
  text: string;
  extraLabel: string;
  /** 追加料金。src/config/site.ts の price.plans.upgrade と揃えてください */
  extra: string;
  extraNote: string;
  note: string;
};

/**
 * 梅津寺宿の一棟貸しだけが持つ「人数・泊数ごとの合計金額」の表。
 * 2026-12-23 追加（ティール株式会社のご提案資料 21ページ）。
 *
 * 一棟貸しは「一棟38,500円＋3名さまから+5,800円＋清掃費8,000円、
 * 2泊以上は宿泊料20%引き」と条件が重なるため、文章だけでは
 * いくらになるのか読み取れません。グループで検討する方は
 * 「ひとりいくらか」で比べるので、その列を付けています。
 */
export type PlanRates = {
  title: string;
  lead: string;
  /** 表の見出し（3列）。[ご利用, 合計, お一人さま1泊あたり] */
  head: readonly string[];
  rows: readonly {
    use: string;
    total: string;
    each: string;
    /** その行だけの補足（20%引き・BBQの料金など）。無い行では出しません */
    note?: string;
  }[];
  note: string;
};

export type PlansPlanContent = {
  index: string;
  label: string;
  title: string;
  price: string;
  priceUnit: string;
  priceNote: string;
  stayLabel: string;
  stay: string;
  /** 滞在先の代表写真。素材が無い滞在先（三津浜）では undefined にし、写真を出しません */
  photo?: PlansPhotoKey;
  paragraphs: readonly string[];
  conditionsTitle: string;
  conditions: readonly string[];
  room?: PlanRoomChange;
  /** 人数・泊数ごとの合計金額の表（いまは梅津寺宿の一棟貸しだけ） */
  rates?: PlanRates;
  /**
   * このプランの申し込みボタン。行き先は Googleフォーム（外部サイト）です。
   * 2026-12-21 追加：申し込みフォームがプランごとに3本に分かれたため、
   * プランの説明の直後に、そのプランのフォームを置いています。
   */
  apply?: PlansLink;
  /** 次に読むページへのテキストリンク。無いプランでは出しません */
  link?: PlansLink;
};

type PlansPlanProps = {
  /** ページ内リンク（比較表の「詳しい内容」）の飛び先になります */
  id: string;
  content: PlansPlanContent;
  /** セクションの背景。上下のセクションと交互になるように指定します */
  tone?: "paper" | "cream";
};

export function PlansPlan({ id, content, tone = "paper" }: PlansPlanProps) {
  /* いったん定数に取り出します。content.rates のままだと、下の map の中では
     「ある」と判定した結果が引き継がれず、毎回「ないかもしれない」扱いになるためです。 */
  const rates = content.rates;

  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-16 py-16 md:scroll-mt-20 md:py-32",
        tone === "paper" ? "bg-paper" : "bg-cream",
      )}
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-12 md:gap-x-16">
          {/* 左: 見出し・料金・滞在先・写真 */}
          <div className="md:col-span-5">
            <SectionHeading
              index={content.index}
              label={content.label}
              title={content.title}
            />

            {/* 料金 */}
            <div className="reveal mt-8 border-y border-sand py-6">
              <p className="label-en text-[0.6rem] text-ink-faint">Price</p>
              <p className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="numeral whitespace-nowrap text-[2rem] leading-[1.1] text-clay md:text-[2.4rem]">
                  {content.price}
                </span>
                <span className="heading-jp text-[1rem] text-ink md:text-[1.1rem]">
                  {content.priceUnit}
                </span>
                <span className="text-[0.8rem] text-ink-faint">
                  / {content.priceNote}
                </span>
              </p>
            </div>

            {/* 滞在先 */}
            <p className="reveal mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="shrink-0 text-[0.72rem] tracking-[0.12em] text-ink-faint">
                {content.stayLabel}
              </span>
              <span className="text-[0.9rem] leading-[1.9] text-soil">
                {content.stay}
              </span>
            </p>

            {content.photo ? (
              <Photo
                image={plansPhotos[content.photo]}
                ratio="3 / 2"
                sizes="(min-width: 768px) 36vw, 100vw"
                className="reveal mt-10"
              />
            ) : null}
          </div>

          {/* 右: どんな滞在になるか ＋ 条件 */}
          <div className="md:col-span-6 md:col-start-7 md:pt-4">
            <div className="reveal space-y-6 text-[0.95rem] leading-[2.1] text-ink-soft">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* 受け入れの条件。あとから「そうだったのか」を作らないための位置です */}
            <div className="reveal mt-10 border-t border-sand pt-8 md:mt-12">
              <h3 className="heading-item text-ink">
                {content.conditionsTitle}
              </h3>
              <ul className="mt-5">
                {content.conditions.map((item) => (
                  <li
                    key={item}
                    className="grid grid-cols-[0.85rem_1fr] gap-x-3 border-b border-sand py-3.5 text-[0.875rem] leading-[2] text-ink-soft"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.95em] h-px bg-clay/50"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 部屋の変更（1ヶ月プランだけ）。
                ⚠ 三津浜の写真・周辺環境・今市との比較は書きません（pending-facts C 章）。 */}
            {content.room ? (
              <div className="reveal mt-10 bg-paper px-6 py-7 md:px-8 md:py-8">
                <h3 className="heading-item text-ink">{content.room.title}</h3>
                <p className="mt-4 text-[0.9rem] leading-[2.05] text-ink-soft">
                  {content.room.text}
                </p>

                <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-sand pt-5">
                  <span className="shrink-0 text-[0.72rem] tracking-[0.12em] text-ink-faint">
                    {content.room.extraLabel}
                  </span>
                  <span className="numeral text-[1.1rem] leading-[1.5] text-clay md:text-[1.25rem]">
                    {content.room.extra}
                  </span>
                  <span className="text-[0.75rem] text-ink-faint">
                    （{content.room.extraNote}）
                  </span>
                </p>

                <p className="mt-4 text-[0.8rem] leading-[2] text-ink-faint">
                  {content.room.note}
                </p>
              </div>
            ) : null}

            {/* 人数・泊数ごとの合計金額（一棟貸しだけ）。
                受け入れの条件を読んだ直後＝「結局いくら?」が出てくる位置です。

                ⚠ 3列の表（ご利用／合計／お一人さま）にはしません。
                  ここは本文側の列なので、PC（1024px）でも幅が376pxしかなく、
                  表にすると3列目の「お一人さま1泊あたり」が切れて読めませんでした
                  （2026-12-23 公開直後に実機で確認）。
                  左に「ご利用」、右に「合計」と「お一人さま」を縦に重ねる形にして、
                  スマホからPCまで同じ組み方で収まるようにしています。 */}
            {rates ? (
              <div className="reveal mt-10 bg-paper px-5 py-7 md:px-8 md:py-8">
                <h3 className="heading-item text-ink">{rates.title}</h3>
                <p className="mt-4 text-[0.88rem] leading-[2.05] text-ink-soft">
                  {rates.lead}
                </p>

                <div className="mt-6 flex items-baseline justify-between border-b border-clay/30 pb-2 text-[0.7rem] tracking-[0.08em] text-ink-faint">
                  <span>{rates.head[0]}</span>
                  <span>{rates.head[1]}</span>
                </div>

                <ul>
                  {rates.rows.map((row) => (
                    <li
                      key={row.use}
                      className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 border-b border-sand py-4"
                    >
                      <div className="min-w-0">
                        <p className="text-[0.85rem] leading-[1.9] text-ink-soft">
                          {row.use}
                        </p>
                        {row.note ? (
                          <p className="mt-1 text-[0.72rem] leading-[1.8] text-ink-faint">
                            {row.note}
                          </p>
                        ) : null}
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="numeral whitespace-nowrap text-[1.05rem] leading-[1.5] text-clay">
                          {row.total}
                        </p>
                        <p className="mt-0.5 whitespace-nowrap text-[0.72rem] leading-[1.7] text-ink-faint">
                          {rates.head[2]}{" "}
                          <span className="numeral">{row.each}</span>
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-[0.78rem] leading-[2] text-ink-faint">
                  {rates.note}
                </p>
              </div>
            ) : null}

            {content.apply ? (
              <div className="reveal mt-10">
                <CtaButton href={content.apply.href} size="md">
                  {content.apply.label}
                </CtaButton>
                <p className="mt-3 text-[0.75rem] text-ink-faint">
                  {siteConfig.applyFormNote}
                </p>
              </div>
            ) : null}

            {content.link ? (
              <div className="reveal mt-9">
                <TextLink href={content.link.href}>
                  {content.link.label}
                </TextLink>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
