import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { availability, lineHref, siteConfig } from "@/config/site";
import { plans } from "@/content/plans";
import { phrase } from "@/lib/jp";

/**
 * 空いている日。/plans/ 専用（通し番号なし）。
 *
 * ■ 何を出しているか（2026-12-23）
 *   予約台帳（Googleスプレッドシート）とつながった**公開用のGoogleカレンダー**を
 *   そのまま埋め込んでいます。出るのは「ご予約済み」という字と日付だけで、
 *   **お客さまのお名前は出ません**。
 *
 * ⚠ マイページに出ている予約カレンダーを、そのまま貼ってはいけません。
 *   あちらは松井さんご本人のカレンダーで、予定の名前にお客さまのお名前が
 *   入っています（例「【梅津寺宿】〇〇 さま　大人2名（1泊）」）。
 *   公開すると、宿泊された方のお名前が誰でも見られる状態になります。
 *
 * ■ 出す・出さない
 *   src/config/site.ts の availability.calendarId が空のときは、
 *   この節ごと画面に出しません（null を返します）。
 *   カレンダーの用意ができていないあいだ、空の枠を見せないためです。
 *
 * ■ 大きさ
 *   スマホは縦に長い枠（高さ480px）、PCは横長（高さ600px）。
 *   Googleカレンダーの埋め込みは中身の高さを外から測れないので、
 *   高さは固定にして、中でスクロールさせています。
 *
 * ■ 文章 … src/content/plans.ts の calendar
 */
export function PlansCalendar() {
  const calendar = plans.calendar;

  // カレンダーがまだ用意できていないときは、節ごと出しません
  if (!availability.calendarId) return null;

  const src =
    "https://calendar.google.com/calendar/embed" +
    `?src=${encodeURIComponent(availability.calendarId)}` +
    `&ctz=${encodeURIComponent(availability.timeZone)}` +
    "&mode=MONTH" +
    "&showTitle=0&showNav=1&showDate=1&showPrint=0" +
    "&showTabs=0&showCalendars=0&showTz=0" +
    "&bgcolor=%23faf7f0";

  return (
    <section
      id={calendar.id}
      className="scroll-mt-16 bg-cream py-20 md:scroll-mt-20 md:py-32"
    >
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:gap-x-16">
          <header className="reveal md:col-span-4">
            <p className="label-en flex items-center gap-3 text-[0.7rem] text-ink-faint">
              <span aria-hidden="true" className="h-px w-8 bg-ink-faint/50" />
              <span>{calendar.label}</span>
            </p>
            <h2 className="heading-jp heading-section mt-5 text-balance text-ink">
              {phrase(calendar.title)}
            </h2>

            <p className="mt-7 text-[0.92rem] leading-[2.05] text-ink-soft">
              {calendar.lead}
            </p>

            <ul className="mt-7">
              {calendar.items.map((item) => (
                <li
                  key={item}
                  className="grid grid-cols-[0.85rem_1fr] gap-x-3 py-2.5 text-[0.85rem] leading-[2.05] text-ink-soft"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.95em] h-px bg-clay/50"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <TextLink href={lineHref}>
                {siteConfig.social.line.label}
              </TextLink>
              <p className="mt-2 text-[0.75rem] leading-[1.9] text-ink-faint">
                {calendar.fallback}
              </p>
            </div>
          </header>

          <div className="reveal md:col-span-8">
            <div className="overflow-hidden border border-sand bg-paper">
              <iframe
                src={src}
                title={calendar.title}
                loading="lazy"
                className="block h-[480px] w-full md:h-[600px]"
                style={{ border: 0 }}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
