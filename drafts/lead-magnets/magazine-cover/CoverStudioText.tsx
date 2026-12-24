import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

// Text under the Cover Studio tool (Megan, Dec 23-24, 2026: "Add the page text").
// Separate from CoverStudio.tsx on purpose: the tool itself is never edited here.

const steps: [string, string][] = [
    ["Add your photo.", "A close-up with a little space above your head works best. Your photo stays on your device."],
    ["Make it yours.", "Type a name, pick your headlines and add stickers for a birthday, graduation, Galentine's or Valentine's. No ideas today? Tap Surprise me."],
    ["Download it free.", "Enter your email, then save it as an image to post, a PDF to print or a short video of your cover."],
]

const lines: [string, string[]][] = [
    ["For the life you want", ["The Year I Stopped Waiting", "One Small Action a Week", "Protecting My Peace: A Field Guide", "The Soft Life, Mortgage Included"]],
    ["For a birthday", ["The 30 Issue", "30 Things I'm Done Apologizing For", "Older, Kinder, Harder to Impress", "Cake First, Questions Later"]],
    ["For your best friend", ["The Group Chat Issue", "Fifteen Years of Voice Notes", "Always Picks Up on the First Ring", "What Happens in the Car Stays in the Car"]],
    ["For the person you love", ["The Us Issue", "Volume 1: How We Met", "Still Stealing My Fries", "Our Favorite Ordinary Sundays"]],
]

const faqs: [string, string][] = [
    ["Is the magazine cover maker free?", "Yes. Making your cover is free, and so are the image, PDF and video downloads. We ask for your email when you download."],
    ["Can I make a magazine cover of myself?", "Yes. Upload a photo, type your name, choose your headlines and stickers and download it. It works on your phone or your computer."],
    ["What size is the magazine cover?", "It's US Letter, 8.5 x 11 inches. The image is 2550 x 3300 pixels, which is 300 pixels per inch at full size, so it prints sharp if your photo is large enough."],
    ["Can I give a personalized magazine cover as a gift?", "Yes, and it's a good last-minute one. Put their photo and name on it, use an inside joke as the headline, print the PDF and slip it into an 8.5 x 11 frame."],
    ["Can I use a real magazine's name on my cover?", "We'd skip it. Magazine names and logos are trademarks. Your cover comes with the ISSUE11 masthead, so it looks like a magazine without borrowing one."],
    ["What happens to my photo?", "Your photo stays on your device while you make and download your cover."],
]

const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebApplication",
            name: "ISSUE11 Cover Studio",
            alternateName: "Free Magazine Cover Maker",
            url: "https://issue11.app/cover-studio",
            applicationCategory: "DesignApplication",
            operatingSystem: "Any",
            description: "A free magazine cover maker. Turn your photo into a personalized magazine cover and download it as an image, PDF or video.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@type": "Organization", name: "ISSUE11", url: "https://issue11.app" },
        },
        {
            "@type": "FAQPage",
            mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        },
    ],
})

// Discreet on purpose (Megan, Dec 24: "Keep it discreet"): small, quiet type so the tool stays the hero. Visible, never hidden.
const css = `
.i11cs{box-sizing:border-box;width:100%;background:#fffefa;color:#5f5955;font-family:"Tight","Inter Tight","Inter",system-ui,sans-serif;font-size:14px;line-height:1.55;padding:48px 24px 56px}
.i11cs *{box-sizing:border-box}
.i11cs .in{max-width:880px;margin:0 auto;padding-top:28px;border-top:1px solid #10101014;display:grid;grid-template-columns:1fr 1fr;gap:28px 56px}
.i11cs h2{font-size:14px;line-height:1.4;letter-spacing:-.01em;font-weight:600;color:#2b2725;margin:0 0 6px}
.i11cs h3{display:inline;font-size:14px;letter-spacing:-.005em;font-weight:500;color:#2b2725;margin:0}
.i11cs p{margin:0 0 6px}
.i11cs a{color:inherit;text-decoration:underline;text-decoration-color:#5f595566;text-underline-offset:3px}
.i11cs a:hover{color:#101010}
.i11cs a:focus-visible,.i11cs summary:focus-visible{outline:2px solid #101010;outline-offset:3px;border-radius:3px}
.i11cs ol{margin:0;padding:0 0 0 18px}
.i11cs li{margin:0 0 4px}
.i11cs details{border-bottom:1px solid #1010100f}
.i11cs summary{cursor:pointer;list-style:none;padding:9px 0;display:flex;justify-content:space-between;gap:16px}
.i11cs summary::-webkit-details-marker{display:none}
.i11cs summary:after{content:"+";color:#8a837e}
.i11cs details[open] summary:after{content:"\\2212"}
.i11cs details p{padding:0 0 10px}
.i11cs .wide{grid-column:1/-1}
@media (max-width:760px){
.i11cs{padding:36px 20px 48px}
.i11cs .in{grid-template-columns:1fr;gap:24px}
.i11cs summary{min-height:44px;align-items:center}
}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function CoverStudioText(props: { style?: React.CSSProperties }) {
    // The tool keeps swipes to itself. Let them carry on to this text once the tool has nothing left to scroll.
    React.useEffect(() => {
        let tries = 0
        const id = window.setInterval(() => {
            const host = document.querySelector('[aria-label="ISSUE11 Cover Studio"]')
            const root = host?.shadowRoot?.querySelector<HTMLElement>(".studio-root")
            if (root) root.style.overscrollBehavior = "auto"
            if (root || ++tries > 40) window.clearInterval(id)
        }, 250)
        return () => window.clearInterval(id)
    }, [])

    return (
        <div className="i11cs" style={{ ...props.style, width: "100%" }}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
            <div className="in">
                <section>
                    <h2>Free Magazine Cover Maker</h2>
                    <p>
                        Put yourself on the cover. Turn your photo into a personalized magazine cover in a few minutes, then print it, post it or give it to someone who'll keep it on the fridge for years.
                    </p>
                </section>

                <section>
                    <h2>How to Make a Magazine Cover of Yourself</h2>
                    <ol>
                        {steps.map(([t, d]) => (
                            <li key={t}>
                                <h3>{t}</h3> {d}
                            </li>
                        ))}
                    </ol>
                </section>

                <section>
                    <h2>Cover Lines You Can Copy</h2>
                    {lines.map(([t, l]) => (
                        <p key={t}>
                            <strong style={{ fontWeight: 500, color: "#2b2725" }}>{t}:</strong> {l.map((x) => `“${x}”`).join(" · ")}
                        </p>
                    ))}
                </section>

                <section>
                    <h2>Want the Whole Magazine?</h2>
                    <p>
                        <a href="https://issue11.app">ISSUE11</a> is our iPhone app for the rest of it: you set the goal, take one small action at a time and get a reward you picked yourself. The photos and little notes you save along the way become your own personal magazine.
                    </p>
                    <p>
                        Making one by hand? Read <a href="https://issue11.app/blog/how-to-make-a-magazine-cover">how to make a magazine cover</a> or <a href="https://issue11.app/blog/birthday-magazine">how to make a birthday magazine</a>.
                    </p>
                </section>

                <section className="wide">
                    <h2>Questions, Answered</h2>
                    {faqs.map(([q, a]) => (
                        <details key={q}>
                            <summary>
                                <h3>{q}</h3>
                            </summary>
                            <p>{a}</p>
                        </details>
                    ))}
                </section>
            </div>
        </div>
    )
}

CoverStudioText.displayName = "Cover Studio Text"
addPropertyControls(CoverStudioText, {
    note: { type: ControlType.String, title: "Note", defaultValue: "Text for Google and visitors", hidden: () => true },
})
