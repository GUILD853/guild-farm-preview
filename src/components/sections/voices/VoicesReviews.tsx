import { Container } from "@/components/ui/Container";
import { voices } from "@/content/voices";

/**
 * /voices/ 02 泊まった人が書いた、そのままの言葉（5人ぶん）。
 *
 * ■ どこから来た文章か
 *   モニター体験アンケート（Googleフォーム・回答13件）の
 *   「体験してみて他の人にオススメできるところ ※PRに使用させてください」への回答です。
 *   13件から5件を選んで、原文のまま置いています。
 *
 * ⚠ 絶対に守ること
 *   ・本文に手を入れない（voices.ts の reviews.items[].body が原文です）。
 *   ・monitorNote（無料のモニター滞在である旨）を必ず一緒に出す。
 *     ここを消すと「有料で泊まった方の感想」と読まれてしまいます。
 *   ・お名前・写真は出さない。attributes はアンケートの年代・都道府県・泊数だけです。
 *
 * ■ 組み方
 *   01（3つの短い言葉）が明朝の大きな字なので、ここは読ませる文章として
 *   本文サイズで組み、1件ずつ紙色の面に載せて区切っています。
 *
 * ■ 文章 … src/content/voices.ts の reviews
 */
export function VoicesReviews() {
  const r = voices.reviews;

  return (
    <section
      id={r.id}
      className="scroll-mt-16 bg-paper py-20 md:scroll-mt-20 md:py-32"
    >
      <Container width="narrow">
        <p className="label-en reveal flex items-center gap-3 text-[0.7rem] text-ink-faint">
          <span className="numeral">{r.index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-ink-faint/50" />
          <span>{r.label}</span>
        </p>

        <h2 className="heading-section reveal mt-7 text-ink md:mt-9">
          {r.title}
        </h2>

        <div className="reveal mt-6 space-y-2 text-[0.92rem] leading-[2.1] text-ink-soft md:mt-8">
          {r.lead.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        {/* ⚠ この注記は消さないこと（無料のモニター滞在であることの明示） */}
        <p className="reveal mt-7 border-l-2 border-clay/40 bg-cream py-4 pl-5 pr-4 text-[0.8rem] leading-[2] text-ink-faint">
          {r.monitorNote}
        </p>

        <ul className="mt-12 space-y-10 md:mt-16 md:space-y-14">
          {r.items.map((item) => (
            <li key={item.body} className="reveal bg-cream px-6 py-8 md:px-10 md:py-11">
              <figure>
                <blockquote>
                  <p className="text-[0.93rem] leading-[2.15] text-ink md:text-[0.98rem]">
                    {item.body}
                  </p>
                </blockquote>
                <figcaption className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-sand pt-5 text-[0.75rem] leading-[1.9] text-ink-faint">
                  <span>{item.attributes}</span>
                  <span aria-hidden="true" className="h-3 w-px bg-ink-faint/40" />
                  <span>{item.stay}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
