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

const css = `
.i11cs{box-sizing:border-box;width:100%;background:#fffefa;color:#101010;font-family:"Tight","Inter Tight","Inter",system-ui,sans-serif;font-size:17px;line-height:1.55;padding:88px 24px 96px;border-top:1px solid #10101014}
.i11cs *{box-sizing:border-box}
.i11cs .in{max-width:1040px;margin:0 auto}
.i11cs h2{font-size:clamp(28px,4.2vw,44px);line-height:1.08;letter-spacing:-.04em;font-weight:700;margin:0 0 16px}
.i11cs h3{font-size:18px;line-height:1.35;letter-spacing:-.015em;font-weight:650;margin:0 0 8px}
.i11cs p{margin:0;max-width:640px;color:#3b3734}
.i11cs section{margin-top:72px}
.i11cs a{color:#101010;text-decoration:underline;text-underline-offset:3px}
.i11cs a:focus-visible{outline:2px solid #101010;outline-offset:3px}
.i11cs ol,.i11cs ul{list-style:none;margin:0;padding:0}
.i11cs .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;margin-top:28px}
.i11cs .steps li{border-top:2px solid #101010;padding-top:16px}
.i11cs .lines{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;margin-top:28px}
.i11cs .lines>div{background:#ffe3ed;border-radius:18px;padding:24px}
.i11cs .lines li{padding:7px 0;color:#2a2522}
.i11cs .faq{display:grid;grid-template-columns:repeat(2,1fr);gap:32px 40px;margin-top:28px}
.i11cs .faq p{font-size:16px}
@media (max-width:760px){
.i11cs{padding:64px 20px 80px;font-size:16px}
.i11cs section{margin-top:56px}
.i11cs .steps,.i11cs .lines,.i11cs .faq{grid-template-columns:1fr;gap:20px}
.i11cs .faq{gap:28px}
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
                <h2>Free Magazine Cover Maker</h2>
                <p>
                    Put yourself on the cover. Turn your photo into a personalized magazine cover in a few minutes, then print it, post it or give it to someone who'll keep it on the fridge for years.
                </p>

                <section>
                    <h2>How to Make a Magazine Cover of Yourself</h2>
                    <ol className="steps">
                        {steps.map(([t, d]) => (
                            <li key={t}>
                                <h3>{t}</h3>
                                <p>{d}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section>
                    <h2>Cover Lines You Can Copy</h2>
                    <p>The best headlines sound like you. Take one of these, or steal a line from your own group chat.</p>
                    <div className="lines">
                        {lines.map(([t, l]) => (
                            <div key={t}>
                                <h3>{t}</h3>
                                <ul>
                                    {l.map((x) => (
                                        <li key={x}>“{x}”</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2>Want the Whole Magazine?</h2>
                    <p>
                        A cover is a good start. <a href="https://issue11.app">ISSUE11</a> is our iPhone app for the rest of it: you set the goal, take one small action at a time and get a reward you picked yourself. The photos and little notes you save along the way become your own personal magazine.
                    </p>
                    <p style={{ marginTop: 16 }}>
                        Making one by hand? Read <a href="https://issue11.app/blog/how-to-make-a-magazine-cover">how to make a magazine cover</a> or <a href="https://issue11.app/blog/birthday-magazine">how to make a birthday magazine</a>.
                    </p>
                </section>

                <section>
                    <h2>Questions, Answered</h2>
                    <div className="faq">
                        {faqs.map(([q, a]) => (
                            <div key={q}>
                                <h3>{q}</h3>
                                <p>{a}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}

CoverStudioText.displayName = "Cover Studio Text"
addPropertyControls(CoverStudioText, {
    note: { type: ControlType.String, title: "Note", defaultValue: "Text for Google and visitors", hidden: () => true },
})
