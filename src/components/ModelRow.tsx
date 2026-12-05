import Link from "next/link"
import { logoFor, PROVIDER_LOGO } from "@/lib/logos"
import { fmtCtx, fmtMonth, fmtRate, modelHref, summary, type Model } from "@/lib/models"

/* Light rounded tile so colour and black marks both read on the dark theme. */
export function LogoTile({ src, size = 36, alt = "" }: { src?: string; size?: number; alt?: string }) {
  const pad = Math.round(size * 0.2)
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-[22%] border border-[#D9DBE8] bg-[#F0F1F7]"
      style={{ width: size, height: size, padding: pad }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} width={size - pad * 2} height={size - pad * 2} className="h-full w-full object-contain" loading="lazy" />
      ) : null}
    </span>
  )
}

export const ModelLogo = ({ m, size = 36 }: { m: Model; size?: number }) => <LogoTile src={logoFor(m)} size={size} alt={`${m.provider} logo`} />
export const ProviderLogo = ({ provider, size = 20 }: { provider: string; size?: number }) => <LogoTile src={PROVIDER_LOGO[provider]} size={size} alt="" />

export function Meta({ children }: { children: React.ReactNode[] }) {
  return (
    <p className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted xl:gap-x-0">
      {children.map((c, i) => (
        <span key={i} className="inline-flex items-center">
          {i > 0 ? <span className="mx-2.5 hidden h-3 w-px bg-line2 xl:inline-block" aria-hidden /> : null}
          {c}
        </span>
      ))}
    </p>
  )
}

export function ModelRow({ m }: { m: Model }) {
  return (
    <Link href={modelHref(m)} className="panel panel-h block p-4 transition-colors md:p-5">
      <div className="flex items-start gap-3.5">
        <ModelLogo m={m} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="flex flex-wrap items-center gap-2 text-[16px] font-bold text-head">
              <span>
                <span className="text-muted">{m.provider}:</span> {m.name}
              </span>
              <span className="tag">{m.task}</span>
            </p>
            <p className="mono text-[12px] text-dim">{fmtMonth(m.released)}</p>
          </div>
          <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{summary(m)}</p>
          <div className="mt-2.5">
            <Meta>
              {[
                <span key="s" className="text-dim">{m.slug}</span>,
                <span key="c">{fmtCtx(m.context)} context</span>,
                <span key="i"><span className="text-text">{fmtRate(m.inRate)}</span> / 1M input model tokens</span>,
                <span key="o"><span className="text-text">{fmtRate(m.outRate)}</span> / 1M output model tokens</span>,
              ]}
            </Meta>
          </div>
        </div>
      </div>
    </Link>
  )
}
