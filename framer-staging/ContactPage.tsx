// 2026-12-14 (Zeus, after a missed site-chat lead): /contact rebuilt to work like a $500K/mo business in his niche.
//   Research: AGENT_SYSTEM/SITE_CHAT_2026-12-14/CONTACT_RESEARCH.md. The hero is the form (2 steps), not two CTA buttons.
//   The old hero CTAs (Discovery Call, HOPS) are gone from the hero. Form posts to n8n "Contact form · ekaistone.com/contact"
//   (/webhook/contact-form): alerts Ekai by text, GHL push and email, makes the GHL contact, returns the best next step.
//   Three fast-path tiles: AI chat (window.JRSChat from the sitewide chat snippet), customer support, start small.
//   Direct lines are no longer behind a "verify you are human" tap. Text goes to the business line (+1 213-903-9411,
//   ARIA answers first, "for a fast answer"). WhatsApp keeps the phoneNumber prop. Email is partners@.
//   Restore point: AGENT_SYSTEM/SITE_CHAT_2026-12-14/backups/ContactPage_before_2026-12-14.tsx
// Kept from earlier: home background pattern (light blue into cream), Instrument Serif + Geist, italic words in home blue
//   #1553D6. Call policy: builds over $4,000 book the $150 Discovery Call, credited within 14 days; product questions go
//   to support@ekaistone.com.

import { useMemo, useState } from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"
import { motion, useReducedMotion } from "framer-motion"

const API = "https://ekaistone.app.n8n.cloud/webhook/contact-form"
const EASE = [0.16, 1, 0.3, 1] as const

function useStill() {
    const reduce = useReducedMotion()
    const isStatic = useIsStaticRenderer()
    return !!reduce || isStatic
}

interface Props {
    phoneNumber: string
    textNumber: string
    email: string
    applyUrl: string
    kitUrl: string
    resultsUrl: string
    style?: React.CSSProperties
}

const NEEDS = [
    "Instagram Sales Agent",
    "Seven Star Build (my whole system, AI-first)",
    "Website or client portal",
    "Low-ticket product or funnel",
    "Meta ads management",
    "Strategy (a plan I run myself)",
    "Telehealth clinic growth",
    "Partnership or press",
    "Support with a purchase",
    "Something else",
]
const REVENUE = ["Not selling yet", "Under $5K", "$5K to $20K", "$20K to $50K", "$50K to $150K", "$150K+"]
const BUDGET = ["Under $1,500", "$1,500 to $5K", "$5K to $15K", "$15K to $30K", "$30K+", "Not sure yet"]
const TIMELINE = ["As soon as possible", "This month", "In 1 to 3 months", "Just exploring"]

const FAQ: [string, string][] = [
    [
        "How fast will I hear back?",
        "Within 1 business day, usually the same day. Want an answer right now? Ask my AI assistant in the corner of this page. It knows every offer and price, and I see every chat.",
    ],
    [
        "What does it cost to work with you?",
        "Do it yourself products start at $37. The Instagram Sales Agent starts at $1,499. Website and low-ticket builds start at $4,999. The Seven Star Build runs $15,000 to $50,000, and monthly management starts at $2,800 a month plus ad spend. Every build gets a fixed quote before anything starts.",
    ],
    [
        "What happens on the Discovery Call?",
        "30 minutes on Zoom with me, $150, credited toward your build if you start within 14 days. We map your offer, what you already have and what's missing, and you leave with a fixed quote.",
    ],
    [
        "Who will I work with?",
        "Me. There's no sales team and no junior account managers. I direct the AI agents that build your system, and I check every page, email and tracking event before it ships.",
    ],
    [
        "Are there payment options?",
        "Most builds can be paid in full, split into payments, or financed. Your quote shows the options for your build. Ad spend and software stay on your own cards and accounts.",
    ],
    [
        "Do you work with smaller businesses?",
        "Yes. If you're under $5K a month, the fastest wins are usually the $37 HOPS Team, the $97 Jupiter Launchpad or the Instagram Sales Agent. Tell me where you are and I'll point you to the one that fits.",
    ],
]

const STEPS: [string, string][] = [
    ["You send this", "Two short steps, about 2 minutes. Tell me what you sell and what you want next."],
    ["I reply within 1 business day", "With the right next step for where you are, not a sales script."],
    ["You get a fixed quote", "If a build fits, a 30 minute Discovery Call ($150, credited within 14 days) ends with one exact price."],
]

type Route = { key: string; title: string; body: string; cta_label: string; cta_url: string }

function openChat(prefill?: string) {
    const w = window as any
    if (w.JRSChat && typeof w.JRSChat.open === "function") w.JRSChat.open(prefill)
    else window.location.href = "mailto:partners@ekaistone.com"
}

function track(eventId: string) {
    const w = window as any
    try {
        if (w.fbq) w.fbq("track", "Lead", { content_name: "contact_form" }, { eventID: eventId })
    } catch (e) {}
    try {
        if (w.gtag) w.gtag("event", "generate_lead", { method: "contact_form" })
    } catch (e) {}
}

const Arrow = () => (
    <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
)

function ContactForm() {
    const [step, setStep] = useState<1 | 2 | 3>(1)
    const [busy, setBusy] = useState(false)
    const [err, setErr] = useState("")
    const [route, setRoute] = useState<Route | null>(null)
    const [f, setF] = useState({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        instagram: "",
        website: "",
        need: "",
        revenue: "",
        budget: "",
        timeline: "",
        message: "",
        company_url: "",
    })
    const set = (k: string) => (e: any) => setF({ ...f, [k]: e.target.value })
    const emailOk = /^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(f.email.trim())

    const next = (e: any) => {
        e.preventDefault()
        if (!f.first_name.trim() || !emailOk) {
            setErr("Add your first name and a valid email to keep going.")
            return
        }
        setErr("")
        setStep(2)
    }
    const send = async (e: any) => {
        e.preventDefault()
        if (!f.need || !f.revenue || !f.message.trim()) {
            setErr("Pick what you need, your monthly revenue, and add a short message.")
            return
        }
        setErr("")
        setBusy(true)
        try {
            const q = new URLSearchParams(window.location.search)
            const r = await fetch(API, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...f,
                    page: window.location.pathname,
                    utm_source: q.get("utm_source") || "",
                    utm_campaign: q.get("utm_campaign") || "",
                    test: q.get("formtest") === "1",
                }),
            })
            const d = await r.json()
            if (!d || !d.ok) throw new Error((d && d.error) || "Something went wrong.")
            track("cf_" + Date.now().toString(36))
            setRoute(d.route)
            setStep(3)
        } catch (x: any) {
            setErr(
                (x && x.message && !/fetch|network|json/i.test(x.message) && x.message) ||
                    "That didn't go through. Please try again, or email partners@ekaistone.com."
            )
        }
        setBusy(false)
    }

    if (step === 3 && route) {
        return (
            <div className="cf cf-done" role="status">
                <span className="cf-check" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                        <path d="M5 12.5l4.2 4.2L19 7" />
                    </svg>
                </span>
                <h3>{route.title}</h3>
                <p>{route.body}</p>
                {route.cta_url ? (
                    <a className="ct-btn ct-btn-p" href={route.cta_url}>
                        {route.cta_label}
                        <Arrow />
                    </a>
                ) : null}
                <button className="cf-link" onClick={() => openChat()}>
                    Or ask my AI assistant now
                </button>
            </div>
        )
    }

    return (
        <form className="cf" onSubmit={step === 1 ? next : send} noValidate>
            <div className="cf-head">
                <h3>Tell me about your business</h3>
                <span>Step {step} of 2</span>
            </div>
            <div className="cf-bar" aria-hidden="true">
                <i style={{ width: step === 1 ? "50%" : "100%" }} />
            </div>
            <input
                className="cf-hp"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                name="company_url"
                value={f.company_url}
                onChange={set("company_url")}
            />
            {step === 1 ? (
                <div className="cf-grid">
                    <label>
                        First name *
                        <input value={f.first_name} onChange={set("first_name")} autoComplete="given-name" required />
                    </label>
                    <label>
                        Last name
                        <input value={f.last_name} onChange={set("last_name")} autoComplete="family-name" />
                    </label>
                    <label className="cf-wide">
                        Email *
                        <input type="email" value={f.email} onChange={set("email")} autoComplete="email" inputMode="email" required />
                    </label>
                    <label className="cf-wide">
                        <span>
                            Phone <em>for a faster reply by text</em>
                        </span>
                        <input type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" inputMode="tel" />
                    </label>
                    <label>
                        Instagram
                        <input value={f.instagram} onChange={set("instagram")} placeholder="@yourhandle" />
                    </label>
                    <label>
                        Website
                        <input value={f.website} onChange={set("website")} placeholder="yoursite.com" inputMode="url" />
                    </label>
                </div>
            ) : (
                <div className="cf-grid">
                    <label className="cf-wide">
                        What do you need help with? *
                        <select value={f.need} onChange={set("need")} required>
                            <option value="">Choose one</option>
                            {NEEDS.map((n) => (
                                <option key={n}>{n}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Monthly revenue *
                        <select value={f.revenue} onChange={set("revenue")} required>
                            <option value="">Choose one</option>
                            {REVENUE.map((n) => (
                                <option key={n}>{n}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Budget for this
                        <select value={f.budget} onChange={set("budget")}>
                            <option value="">Choose one</option>
                            {BUDGET.map((n) => (
                                <option key={n}>{n}</option>
                            ))}
                        </select>
                    </label>
                    <p className="cf-help cf-wide">Builds start at $1,499. Full systems start at $15K.</p>
                    <label className="cf-wide">
                        Timeline
                        <select value={f.timeline} onChange={set("timeline")}>
                            <option value="">Choose one</option>
                            {TIMELINE.map((n) => (
                                <option key={n}>{n}</option>
                            ))}
                        </select>
                    </label>
                    <label className="cf-wide">
                        What do you sell, and what do you want to happen next? *
                        <textarea rows={4} value={f.message} onChange={set("message")} placeholder="A few sentences are enough." required />
                    </label>
                </div>
            )}
            {err ? (
                <p className="cf-err" role="alert">
                    {err}
                </p>
            ) : null}
            <div className="cf-actions">
                {step === 2 ? (
                    <button
                        type="button"
                        className="cf-back"
                        onClick={() => {
                            setErr("")
                            setStep(1)
                        }}
                    >
                        Back
                    </button>
                ) : null}
                <button type="submit" className="ct-btn ct-btn-p cf-go" disabled={busy}>
                    {step === 1 ? "Next" : busy ? "Sending" : "Get in touch"}
                    <Arrow />
                </button>
            </div>
            <p className="cf-note">Your details go to Ekai only. No spam, no list selling.</p>
        </form>
    )
}

/**
 * CONTACT (ekaistone.com/contact)
 *
 * @framerIntrinsicWidth 1200
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function ContactPage(props: Props) {
    const p: Props = {
        ...props,
        phoneNumber: props.phoneNumber || "527775046413",
        textNumber: props.textNumber || "12139039411",
        email: props.email || "partners@ekaistone.com",
        applyUrl: props.applyUrl || "/seven-star/apply",
        kitUrl: !props.kitUrl || props.kitUrl === "/launch-kit" ? "/hops" : props.kitUrl,
        resultsUrl: props.resultsUrl || "/results-reviews",
    }
    const still = useStill()
    const css = useMemo(() => FONT_CSS + CSS, [])
    const up = (d: number) => ({
        initial: still ? false : { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, delay: d, ease: EASE as any },
    })
    const inView = (i: number) => ({
        initial: still ? false : { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-8% 0px" },
        transition: { duration: 0.7, delay: i * 0.08, ease: EASE as any },
    })
    const digits = (s: string) => s.replace(/\D/g, "")
    return (
        <div className="ct" style={{ ...props.style, position: "relative" }}>
            <style>{css}</style>

            <header className="ct-hero">
                <div className="ct-wrap ct-hero-grid">
                    <div className="ct-hero-copy">
                        <motion.p className="ct-kicker" {...(up(0) as any)}>
                            <span className="dot" />
                            No sales team. Just me.
                        </motion.p>
                        <motion.h1 className="ct-h1" {...(up(0.08) as any)}>
                            You bring the audience. <span className="ct-it">I'll build what makes it pay.</span>
                        </motion.h1>
                        <motion.p className="ct-lead" {...(up(0.2) as any)}>
                            Tell me what you sell and where you want it to go. Your message comes straight to me, and you'll hear back
                            within 1 business day.
                        </motion.p>
                        <motion.ul className="ct-promise" {...(up(0.3) as any)}>
                            <li>Reply within 1 business day</li>
                            <li>A clear next step, no pressure</li>
                            <li>A fixed quote before any build</li>
                        </motion.ul>
                        <motion.div className="ct-mini" {...(up(0.4) as any)}>
                            <div>
                                <b>17</b>
                                <span>Years in business</span>
                            </div>
                            <div>
                                <b>$400M+</b>
                                <span>Revenue generated*</span>
                            </div>
                            <div>
                                <b>1.2 yrs</b>
                                <span>Avg. client retention</span>
                            </div>
                        </motion.div>
                    </div>
                    <motion.div id="contact-form" className="ct-form-wrap" {...(up(0.15) as any)}>
                        <ContactForm />
                    </motion.div>
                </div>
            </header>

            <section className="ct-sec ct-paths">
                <div className="ct-wrap">
                    <p className="ct-eyebrow">Not a project yet?</p>
                    <h2 className="ct-h2">
                        Pick the <span className="ct-it">fastest path.</span>
                    </h2>
                    <div className="ct-tiles">
                        <motion.div className="ct-tile" {...(inView(0) as any)}>
                            <span className="ct-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M4 5h16v11H8l-4 4z" />
                                    <path d="M8 10h8M8 13h5" />
                                </svg>
                            </span>
                            <h3>Ask my AI assistant</h3>
                            <p>Offers, prices and fit, answered in seconds at any hour. I see every chat.</p>
                            <button className="ct-btn ct-btn-p" onClick={() => openChat()}>
                                Start a chat
                            </button>
                        </motion.div>
                        <motion.div className="ct-tile" {...(inView(1) as any)}>
                            <span className="ct-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />
                                    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01" />
                                </svg>
                            </span>
                            <h3>Already a customer?</h3>
                            <p>Order, sign-in or download issue? Email support from the address you bought with, or tap Get help in your portal.</p>
                            <a className="ct-btn ct-btn-g" href="mailto:support@ekaistone.com">
                                Email support
                            </a>
                            <a className="ct-link" href="/portal">
                                Open your portal
                                <Arrow />
                            </a>
                        </motion.div>
                        <motion.div className="ct-tile" {...(inView(2) as any)}>
                            <span className="ct-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />
                                </svg>
                            </span>
                            <h3>Want to start small?</h3>
                            <p>Six plug-in AI agents for your content, site, support and ads for $37, or 32 free trainings.</p>
                            <a className="ct-btn ct-btn-g" href={p.kitUrl}>
                                See the HOPS Team ($37)
                            </a>
                            <a className="ct-link" href="/training">
                                Free training
                                <Arrow />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="ct-sec ct-alt">
                <div className="ct-wrap">
                    <p className="ct-eyebrow">What happens next</p>
                    <h2 className="ct-h2">
                        After you hit <span className="ct-it">send.</span>
                    </h2>
                    <ol className="ct-steps">
                        {STEPS.map(([h, t], i) => (
                            <motion.li key={h} {...(inView(i) as any)}>
                                <span className="n">0{i + 1}</span>
                                <h3>{h}</h3>
                                <p>{t}</p>
                            </motion.li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="ct-sec">
                <div className="ct-wrap ct-proof-grid">
                    <figure className="ct-quote">
                        <blockquote>
                            &ldquo;Working with Ekai was exceptional for my business and my life as a whole. He wasn't just an ads guy, he was a
                            true partner.&rdquo;
                        </blockquote>
                        <figcaption>
                            <b>Alex Brown</b> Strength in Harmony, Founder
                        </figcaption>
                    </figure>
                    <div className="ct-proof">
                        <div className="ct-stats">
                            <div>
                                <b>17</b>
                                <span>Years in business</span>
                            </div>
                            <div>
                                <b>8.3x</b>
                                <span>Average ROAS</span>
                            </div>
                            <div>
                                <b>$400M+</b>
                                <span>Revenue generated*</span>
                            </div>
                            <div>
                                <b>1.2 yrs</b>
                                <span>Avg. client retention</span>
                            </div>
                        </div>
                        <a className="ct-link" href={p.resultsUrl}>
                            See every result and review
                            <Arrow />
                        </a>
                        <p className="ct-disc">
                            *Results are from real clients and are not typical or guaranteed. Your results depend on your offer, effort and
                            market.
                        </p>
                    </div>
                </div>
            </section>

            <section className="ct-sec ct-lines">
                <div className="ct-wrap">
                    <p className="ct-eyebrow">Direct lines</p>
                    <h2 className="ct-h2">
                        Rather message <span className="ct-it">another way?</span>
                    </h2>
                    <div className="ct-chs">
                        <a className="ct-ch" href={"sms:+" + digits(p.textNumber)}>
                            <span className="ct-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M4 5h16v11H8l-4 4z" />
                                </svg>
                            </span>
                            <h3>Text</h3>
                            <p>iMessage or SMS, for a fast answer.</p>
                            <span className="ct-go">
                                Open a text
                                <Arrow />
                            </span>
                        </a>
                        <a className="ct-ch" href={"https://wa.me/" + digits(p.phoneNumber)} target="_blank" rel="noopener">
                            <span className="ct-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M5 19l1.2-3.6A8 8 0 1 1 9 18.4z" />
                                    <path d="M9.5 9.5c.3 2 2.2 4 4.5 4.6" />
                                </svg>
                            </span>
                            <h3>WhatsApp</h3>
                            <p>For international partners.</p>
                            <span className="ct-go">
                                Open WhatsApp
                                <Arrow />
                            </span>
                        </a>
                        <a className="ct-ch" href={"mailto:" + p.email}>
                            <span className="ct-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M3 6h18v12H3z" />
                                    <path d="M3 7l9 6 9-6" />
                                </svg>
                            </span>
                            <h3>Email</h3>
                            <p>Proposals, partnerships or a detailed brief.</p>
                            <span className="ct-go">
                                {p.email}
                                <Arrow />
                            </span>
                        </a>
                    </div>
                </div>
            </section>

            <section className="ct-sec ct-alt">
                <div className="ct-wrap ct-faq">
                    <div>
                        <p className="ct-eyebrow">Questions</p>
                        <h2 className="ct-h2">The short version.</h2>
                    </div>
                    <div>
                        {FAQ.map(([q, a]) => (
                            <details key={q}>
                                <summary>{q}</summary>
                                <p>{a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="ct-door">
                <div className="ct-wrap ct-door-in">
                    <h2 className="ct-h2">
                        Bring the audience. <span className="ct-it">I'll build the system around it.</span>
                    </h2>
                    <div className="ct-ctas">
                        <a className="ct-btn ct-btn-p" href="#contact-form">
                            Start your message
                            <Arrow />
                        </a>
                        <button className="ct-btn ct-btn-g" onClick={() => openChat()}>
                            Ask my AI assistant
                        </button>
                    </div>
                    <p className="ct-disc">No guaranteed results. Ad spend, software and platform fees are paid by you, on your own accounts.</p>
                </div>
            </section>
        </div>
    )
}

addPropertyControls(ContactPage, {
    phoneNumber: { type: ControlType.String, title: "WhatsApp (digits)", defaultValue: "527775046413" },
    textNumber: { type: ControlType.String, title: "Text line (digits)", defaultValue: "12139039411" },
    email: { type: ControlType.String, title: "Email", defaultValue: "partners@ekaistone.com" },
    applyUrl: { type: ControlType.String, title: "Apply URL", defaultValue: "/seven-star/apply" },
    kitUrl: { type: ControlType.String, title: "HOPS Team URL", defaultValue: "/hops" },
    resultsUrl: { type: ControlType.String, title: "Results URL", defaultValue: "/results-reviews" },
})

const FONT_CSS =
    "@import url(https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&display=swap);"

const CSS = `
.ct{--blue:#1553D6;--ink:#0D1626;--soft:#3E4A5C;--muted:#55606F;--line:rgba(13,22,38,.10);--line2:rgba(13,22,38,.18);--cream:#F5F0E6;--surface:#FFFFFF;
 position:relative;width:100%;background:var(--cream);color:var(--ink);font-family:Geist,ui-sans-serif,system-ui,sans-serif;font-size:18px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip}
.ct *{box-sizing:border-box}
:where(.ct) :is(h1,h2,h3,p,figure,blockquote,ol,ul){margin:0;padding:0}
.ct a{color:inherit}
.ct button{font:inherit;color:inherit}
.ct :is(a,button,summary,input,select,textarea):focus-visible{outline:2px solid var(--blue);outline-offset:3px}
.ct svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none;transition:transform .2s}
.ct .ct-wrap{position:relative;max-width:1200px;margin:0 auto;padding:0 40px}
.ct .ct-it{font-style:italic;color:var(--blue)}
.ct .ct-hero{position:relative;padding:112px 0 96px;border-bottom:1px solid var(--line);background:radial-gradient(900px 520px at 85% 0%,rgba(30,107,255,.18),transparent 60%),linear-gradient(180deg,#D9E9FF 0%,#EAF2FF 55%,#F5F0E6 100%)}
.ct .ct-hero-grid{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:56px;align-items:start}
.ct .ct-hero-copy{padding-top:12px}
.ct .ct-kicker{display:inline-flex;align-items:center;gap:10px;margin-bottom:24px;padding:7px 14px 7px 10px;border:1px solid var(--line);border-radius:99px;background:rgba(255,255,255,.65);font-size:14px;color:#5A5146}
.ct .ct-kicker .dot{width:8px;height:8px;border-radius:50%;background:#22C55E;box-shadow:0 0 0 3px rgba(34,197,94,.18);animation:ctPulse 2.2s ease-in-out infinite}
@keyframes ctPulse{50%{box-shadow:0 0 0 7px rgba(34,197,94,0)}}
.ct .ct-h1{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:clamp(48px,6vw,88px);line-height:.98;letter-spacing:-.025em;text-wrap:balance}
.ct .ct-lead{margin-top:24px;max-width:540px;color:var(--soft);font-size:20px;font-weight:300}
.ct .ct-promise{list-style:none;display:grid;gap:10px;margin-top:26px}
.ct .ct-promise li{display:flex;align-items:center;gap:12px;font-size:16.5px;font-weight:500}
.ct .ct-promise li::before{content:"";width:22px;height:22px;flex:none;border-radius:50%;background:var(--blue) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4L18 8'/%3E%3C/svg%3E") center/14px no-repeat}
.ct .ct-mini{display:flex;flex-wrap:wrap;gap:28px;margin-top:34px;padding-top:24px;border-top:1px solid var(--line)}
.ct .ct-mini b{display:block;font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:36px;line-height:1}
.ct .ct-mini span{display:block;margin-top:4px;font-size:13px;color:var(--muted)}
.ct .ct-form-wrap{position:relative;scroll-margin-top:96px}
.ct .cf{padding:28px;border-radius:24px;background:var(--surface);border:1px solid var(--line2);box-shadow:0 30px 70px -30px rgba(13,22,38,.35)}
.ct .cf-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.ct .cf-head h3{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:30px;line-height:1.05}
.ct .cf-head span{font-family:"Geist Mono",ui-monospace,monospace;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
.ct .cf-bar{height:4px;border-radius:4px;background:rgba(21,83,214,.12);margin:14px 0 20px;overflow:hidden}
.ct .cf-bar i{display:block;height:100%;background:var(--blue);border-radius:4px;transition:width .4s cubic-bezier(.16,1,.3,1)}
.ct .cf-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.ct .cf-wide{grid-column:1/-1}
.ct .cf label{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:500;color:var(--ink)}
.ct .cf label em{font-style:normal;font-weight:400;color:var(--muted);margin-left:6px}
.ct .cf :is(input,select,textarea){width:100%;min-height:48px;padding:11px 14px;border-radius:12px;border:1px solid var(--line2);background:#FBFAF7;color:var(--ink);font:inherit;font-size:16px;font-weight:400;transition:border-color .2s,box-shadow .2s;appearance:none;-webkit-appearance:none}
.ct .cf select{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2355606F' stroke-width='1.8'%3E%3Cpath d='M5 8l5 5 5-5'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;background-size:18px;padding-right:40px}
.ct .cf textarea{min-height:110px;resize:vertical;line-height:1.5}
.ct .cf :is(input,select,textarea):focus{outline:none;border-color:var(--blue);box-shadow:0 0 0 3px rgba(21,83,214,.14);background:#fff}
.ct .cf .cf-hp{position:absolute;left:-9999px;width:1px;height:1px;min-height:0;padding:0;border:0;opacity:0}
.ct .cf-help{font-size:13px;color:var(--muted);margin-top:-6px}
.ct .cf-err{margin-top:14px;font-size:14px;color:#B42318}
.ct .cf-actions{display:flex;gap:10px;margin-top:20px}
.ct .cf-go{flex:1}
.ct .cf-go:disabled{opacity:.6;cursor:default}
.ct .cf-back{min-height:54px;padding:0 20px;border-radius:999px;border:1px solid var(--line2);background:transparent;cursor:pointer;font-weight:500}
.ct .cf-note{margin-top:12px;font-size:12.5px;color:var(--muted);text-align:center}
.ct .cf-done{display:flex;flex-direction:column;align-items:flex-start;gap:14px}
.ct .cf-done h3{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:34px;line-height:1.05}
.ct .cf-done p{color:var(--soft);font-weight:300}
.ct .cf-check{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:rgba(34,197,94,.14);color:#15803D}
.ct .cf-check svg{width:26px;height:26px;stroke-width:2.4}
.ct .cf-link{border:0;background:none;padding:6px 0;color:var(--blue);font-weight:600;font-size:15px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.ct .ct-ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.ct .ct-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:0 28px;border-radius:999px;font-size:16px;font-weight:600;text-decoration:none;cursor:pointer;border:0;transition:background-color .2s,border-color .2s,transform .2s,box-shadow .2s}
.ct .ct-btn:hover svg,.ct .ct-link:hover svg,.ct .ct-ch:hover .ct-go svg{transform:translateX(3px)}
.ct .ct-btn-p{background:var(--blue);color:#fff}
.ct .ct-btn-p:hover{background:#2E6BE6;transform:translateY(-1px);box-shadow:0 16px 38px -14px rgba(21,83,214,.65)}
.ct .ct-btn-g{border:1px solid rgba(13,22,38,.16);background:transparent;color:var(--ink)}
.ct .ct-btn-g:hover{border-color:rgba(13,22,38,.32)}
.ct .ct-link{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:var(--blue);font-weight:600;font-size:15px;text-decoration:none}
.ct .ct-disc{margin-top:14px;color:var(--muted);font-size:13px;line-height:1.6;max-width:760px}
.ct .ct-sec{padding:112px 0}
.ct .ct-alt{background:#F5F0E6;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.ct .ct-paths,.ct .ct-lines{background:#FFFFFF}
.ct .ct-eyebrow{display:inline-flex;align-items:center;gap:10px;font-family:"Geist Mono",ui-monospace,monospace;font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--blue);margin-bottom:18px}
.ct .ct-eyebrow::before{content:"";width:18px;height:1px;background:var(--blue);opacity:.6}
.ct .ct-h2{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:clamp(38px,4.6vw,62px);line-height:1.04;letter-spacing:-.02em;max-width:20ch;text-wrap:balance}
.ct .ct-tiles,.ct .ct-chs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:44px}
.ct .ct-tile,.ct .ct-ch{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:26px;border-radius:22px;border:1px solid var(--line);background:#F5F0E6;text-decoration:none;transition:border-color .25s,transform .25s}
.ct .ct-tile:hover,.ct .ct-ch:hover{border-color:rgba(21,83,214,.35)}
.ct .ct-tile p,.ct .ct-ch p{color:var(--soft);font-weight:300;font-size:16px;flex:1}
.ct .ct-tile .ct-btn{width:100%}
.ct .ct-tile .ct-link{min-height:32px;margin-top:-4px}
.ct .ct-ico{display:grid;place-items:center;width:46px;height:46px;border-radius:14px;border:1px solid rgba(21,83,214,.4);color:var(--blue);background:#fff}
.ct .ct-ico svg{width:22px;height:22px}
.ct :is(.ct-tile,.ct-ch) h3{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:30px;line-height:1.05}
.ct .ct-go{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:52px;padding:0 16px;border-radius:14px;border:1px solid var(--blue);background:rgba(21,83,214,.08);color:var(--blue);font-size:15px;font-weight:600;overflow-wrap:anywhere}
.ct .ct-steps{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:44px}
.ct .ct-steps li{padding:26px;border-radius:22px;background:#fff;border:1px solid var(--line)}
.ct .ct-steps .n{font-family:"Geist Mono",ui-monospace,monospace;font-size:13px;color:var(--blue);letter-spacing:.1em}
.ct .ct-steps h3{margin-top:12px;font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:28px;line-height:1.1}
.ct .ct-steps p{margin-top:10px;color:var(--soft);font-weight:300;font-size:16px}
.ct .ct-proof-grid{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:56px;align-items:center}
.ct .ct-quote blockquote{font-family:"Instrument Serif",Georgia,serif;font-size:clamp(30px,3.4vw,44px);line-height:1.15;letter-spacing:-.01em}
.ct .ct-quote figcaption{margin-top:18px;font-size:15px;color:var(--muted)}
.ct .ct-quote figcaption b{color:var(--ink);font-weight:600;margin-right:6px}
.ct .ct-proof{padding:26px;border-radius:24px;border:1px solid var(--line2);background:linear-gradient(160deg,rgba(21,83,214,.07),transparent 50%),var(--surface)}
.ct .ct-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;padding-bottom:18px;border-bottom:1px solid var(--line)}
.ct .ct-stats b{display:block;font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:44px;line-height:1}
.ct .ct-stats span{display:block;margin-top:6px;font-size:13.5px;color:var(--muted)}
.ct .ct-faq{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:64px;align-items:start}
.ct .ct-faq details{border-top:1px solid var(--line)}
.ct .ct-faq details:last-of-type{border-bottom:1px solid var(--line)}
.ct .ct-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:24px;min-height:44px;padding:20px 0;font-size:18px;font-weight:500}
.ct .ct-faq summary::-webkit-details-marker{display:none}
.ct .ct-faq summary::after{content:"+";flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;border:1px solid var(--line);color:var(--blue);font-size:18px;line-height:1;transition:transform .25s}
.ct .ct-faq details[open] summary::after{transform:rotate(45deg)}
.ct .ct-faq details p{padding:0 0 24px;color:var(--soft);font-weight:300;max-width:660px}
.ct .ct-door{padding:112px 0;background:linear-gradient(180deg,#F5F0E6 0%,#D9E9FF 100%)}
.ct .ct-door-in .ct-h2{max-width:22ch}
@media (max-width:960px){
 .ct .ct-hero-grid,.ct .ct-faq,.ct .ct-proof-grid{grid-template-columns:minmax(0,1fr);gap:36px}
 .ct .ct-tiles,.ct .ct-chs,.ct .ct-steps{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:640px){
 .ct{font-size:17px}
 .ct .ct-wrap{padding:0 16px}
 .ct .ct-hero{padding:64px 0 56px}
 .ct .ct-h1{font-size:clamp(42px,12vw,56px)}
 .ct .ct-lead{font-size:18px}
 .ct .cf{padding:20px}
 .ct .cf-grid{grid-template-columns:minmax(0,1fr)}
 .ct .ct-ctas .ct-btn{width:100%}
 .ct .ct-sec,.ct .ct-door{padding:72px 0}
 .ct .ct-tile,.ct .ct-ch,.ct .ct-proof,.ct .ct-steps li{padding:22px}
 .ct .ct-stats b{font-size:38px}
 .ct .ct-mini{display:none}
}
@media (prefers-reduced-motion: reduce){.ct .ct-kicker .dot{animation:none}.ct .cf-bar i{transition:none}}
`
