import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/ui/CtaButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { lineHref, siteConfig } from "@/config/site";
import { plans } from "@/content/plans";
import { phrase } from "@/lib/jp";

/**
 * 08　どちらにするか迷ったら。/plans/ 専用。
 *
 * 見出しと本文はクライアント確定です（指示書16）。言い換えないでください。
 *
 * ⚠ 申し込みのボタンは置きません。すぐ下に共通CTA（ClosingCta）が続くので、
 *   同じ役割のボタンが2つ並ぶのを避けています。
 *   置いているのは「LINEで相談する」だけです（2026-12-23・松井さんの指示）。
 *   迷っている人の行き先はLINEにまとめる、という決めごとによるもので、
 *   申し込み（フォーム）とは役割が違うため、ここに並べても重なりません。
 * ⚠ 「1週間＝初心者」「1ヶ月＝本格的」のような優劣・人物像は書きません。
 *
 * ■ 文章 … src/content/plans.ts の decide
 */
export function PlansDecide() {
  return (
    <section
      id="decide"
      className="scroll-mt-16 bg-paper pt-16 pb-16 md:scroll-mt-20 md:pt-32 md:pb-24"
    >
      <Container width="narrow">
        <SectionHeading
          index={plans.decide.index}
          label={plans.decide.label}
          title={plans.decide.title}
        />

        <div className="reveal wrap-phrase mt-8 max-w-[36em] space-y-5 text-[0.95rem] leading-[2.1] text-ink-soft md:text-[1.02rem]">
          {plans.decide.body.map((line) => (
            <p key={line}>{phrase(line)}</p>
          ))}
        </div>

        {/* 迷っている方の行き先。LINEは「決める前の相談」、
            フォームは「申し込みの手続き」と役割を分けています。 */}
        <div className="reveal mt-12 border-t border-sand pt-10 md:mt-14">
          <h3 className="heading-jp text-[1.1rem] text-ink md:text-[1.2rem]">
            {phrase(plans.decide.line.title)}
          </h3>
          <p className="mt-4 max-w-[34em] text-[0.9rem] leading-[2.05] text-ink-soft">
            {plans.decide.line.text}
          </p>
          <div className="mt-7">
            <CtaButton href={lineHref} variant="outline" size="md">
              {siteConfig.social.line.label}
            </CtaButton>
            <p className="mt-3 text-[0.75rem] text-ink-faint">
              {siteConfig.social.line.reply}（LINE {siteConfig.social.line.handle}）
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
