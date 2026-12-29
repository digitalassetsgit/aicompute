import type { Metadata } from "next"
import { MeetingForm } from "@/components/flows/MeetingForm"
import { Breadcrumb } from "@/components/ui"

export const metadata: Metadata = { title: "Book a Meeting" }

const AUDIENCE = [
  "AI Factory Owners",
  "Compute Token Issuers",
  "Institutional Buyers",
  "Strategic Investors",
  "Global Partners",
  "Enterprise Customers",
]

export default function Page() {
  return (
    <>
      <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
        <div className="wrap pb-10 pt-10 md:pb-12 md:pt-14">
          <Breadcrumb title="Book a Meeting" />
          <div className="mt-5 flex flex-wrap gap-2"><span className="demo-badge">Preview, requests are not sent yet</span></div>
          <h1 className="h-display mt-4 max-w-[900px] text-[36px] md:text-[52px]">Book a Meeting</h1>
          <p className="mt-4 max-w-[700px] text-[16.5px] leading-relaxed text-text/85 md:text-[17.5px]">
            Schedule an institutional or commercial meeting with our team. Tell us who you are and what you want to discuss, and the team will confirm a time by email.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">{AUDIENCE.map((a) => <span key={a} className="tag">{a}</span>)}</div>
        </div>
      </section>
      <section className="pb-24">
        <div className="wrap grid gap-6 lg:grid-cols-[1fr_340px]">
          <MeetingForm />
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="card3 p-5">
              <p className="text-[15px] font-bold text-head">What happens next</p>
              <ul className="check-list mt-3">
                {[
                  ["Request received", "We confirm the meeting time by email."],
                  ["Short agenda", "We review your purpose so the right people join."],
                  ["Follow up", "The team shares materials and next steps after the meeting."],
                ].map(([t, b]) => (
                  <li key={t}>
                    <span>
                      <span className="block text-[14.5px] font-bold text-head">{t}</span>
                      <span className="mt-0.5 block text-[13.5px] text-muted">{b}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
