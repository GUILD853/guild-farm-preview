import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { lineHref, siteConfig } from "@/config/site";
import { plans } from "@/content/plans";
import { phrase } from "@/lib/jp";

/**
 * お申し込みと、キャンセルの決まり。/plans/ 専用（通し番号なし）。
 *
 * ■ 置き場所（2026-12-23・松井さんの指示）
 *   料金の比較表（01 PlansCompare）の**すぐ下**です。
 *   「空いている日・キャンセルの決まりが申し込む前にわからない」ことが
 *   ティール株式会社の調べで弱点に挙がったため、金額を見た直後に読める位置へ置いています。
 *
 * ■ 組み方
 *   ・5つのかたまり（締切／支払い／キャンセル料／自然災害／そのほか）を縦に並べます。
 *   ・rows（左に見出し・右に中身）と items（箇条書き）の両方を持てる形にして、
 *     表で見せたほうがいいもの（期限・料率）と、文章で読ませるものを分けています。
 *   ・背景は上の比較（cream）と下の過ごし方（cream）の間に入るので paper にして、
 *     決まりごとの節であることが色で分かるようにしています。
 *
 * ⚠ ここは「お金とお約束」の節です。やわらかいブランドコピーを足さないでください。
 * ⚠ 口座番号は書きません（自動返信でお伝えしています）。
 * ⚠ 金額・期限を直すときは、予約台帳のプログラム（GUILD予約台帳.gs の CONF）と
 *   食い違わないようにしてください。自動返信に書かれる期限とずれます。
 *
 * ■ 文章 … src/content/plans.ts の policy
 */
export function PlansPolicy() {
  const policy = plans.policy;

  return (
    <section
      id={policy.id}
      className="scroll-mt-16 bg-paper py-20 md:scroll-mt-20 md:py-32"
    >
      <Container width="narrow">
        <header className="reveal">
          <p className="label-en flex items-center gap-3 text-[0.7rem] text-ink-faint">
            <span aria-hidden="true" className="h-px w-8 bg-ink-faint/50" />
            <span>{policy.label}</span>
          </p>
          <h2 className="heading-jp heading-section mt-5 text-balance text-ink">
            {phrase(policy.title)}
          </h2>
        </header>

        <p className="reveal mt-8 max-w-[38em] text-[0.95rem] leading-[2.05] text-ink-soft">
          {policy.lead}
        </p>

        <div className="mt-12 space-y-12 md:mt-16 md:space-y-14">
          {policy.groups.map((group) => (
            <div key={group.title} className="reveal">
              <h3 className="heading-item border-b border-clay/30 pb-3 text-ink">
                {group.title}
              </h3>

              {/* 期限・料率は左右2列の表で。スマホでは縦に積みます */}
              {"rows" in group && group.rows ? (
                <dl className="mt-1">
                  {group.rows.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1 border-b border-sand py-4 md:grid-cols-[12rem_1fr] md:gap-8 md:py-5"
                    >
                      <dt className="text-[0.85rem] leading-[1.9] text-clay">
                        {row.label}
                      </dt>
                      <dd className="text-[0.9rem] leading-[2.05] text-ink-soft">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {/* 文章で読ませる決まり */}
              {"items" in group && group.items ? (
                <ul className={"rows" in group && group.rows ? "mt-6" : "mt-5"}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="grid grid-cols-[0.85rem_1fr] gap-x-3 py-2.5 text-[0.875rem] leading-[2.05] text-ink-soft"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.95em] h-px bg-clay/50"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {"note" in group && group.note ? (
                <p className="mt-5 bg-cream px-5 py-4 text-[0.82rem] leading-[2.05] text-soil md:px-6 md:py-5">
                  {group.note}
                </p>
              ) : null}
            </div>
          ))}
        </div>

        <div className="reveal mt-12 border-t border-sand pt-8">
          <p className="text-[0.88rem] leading-[2.05] text-ink-soft">
            {policy.closing}
          </p>
          <div className="mt-5">
            <TextLink href={lineHref}>
              {siteConfig.social.line.label}
            </TextLink>
            <p className="mt-2 text-[0.75rem] text-ink-faint">
              {siteConfig.social.line.reply}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
