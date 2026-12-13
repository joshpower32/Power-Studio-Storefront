#!/usr/bin/env python3
"""
Builds the Power Studio legal pages (privacy, terms, refunds, cookies, accessibility)
in first-person wording, using the PowerStudio compliance kit's page layout and legal.css.

Usage (from the repo root):
    python3 scripts/build_legal.py

Edit the text below, re-run, and commit the changed .html files. Keep the refund and
care-plan wording in step with agreement.html.
"""
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
cfg = json.loads((ROOT / "site.json").read_text(encoding="utf-8"))
e = html.escape
UPDATED = cfg["last_updated"]
EMAIL = cfg["business"]["email"]
MAIL = f'<a href="mailto:{EMAIL}">{EMAIL}</a>'


def ext(url, text):
    return (f'<a href="{e(url)}" target="_blank" rel="noopener">{e(text)}'
            '<span class="sr-only"> (opens in a new tab)</span></a>')


AGREEMENT = ('<a href="agreement.html">Website Design Agreement</a>')

PAGES = [
    ("privacy.html", "Privacy Policy"),
    ("terms.html", "Terms of Use"),
    ("refund-policy.html", "Refund Policy"),
    ("cookies.html", "Cookie Policy"),
    ("accessibility.html", "Accessibility"),
    ("agreement.html", "Website Design Agreement"),
]

CONTACT = (f'<address class="lg-contact"><strong>Joshua Power, Power Studio</strong><br>'
           f'Hamilton, Ontario, Canada<br>Email: {MAIL}</address>')


def page(filename, title, summary, sections):
    toc = "".join(f'<li><a href="#{sid}">{e(h)}</a></li>' for sid, h, _ in sections)
    body = "".join(
        f'<section id="{sid}" aria-labelledby="{sid}-h"><h2 id="{sid}-h">{e(h)}</h2>{content}</section>'
        for sid, h, content in sections)
    nav = "".join(
        '<li><a href="{}"{}>{}</a></li>'.format(f, ' aria-current="page"' if f == filename else "", e(t))
        for f, t in PAGES)
    return f"""<!DOCTYPE html>
<html lang="en-CA">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{e(title)} — Power Studio</title>
    <meta name="description" content="{e(title)} for Power Studio, web design and development in Hamilton, Ontario.">
    <meta name="theme-color" content="#17171d">
    <link rel="canonical" href="https://powerstudiostorefront.com/{filename}">
    <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
    <link rel="stylesheet" href="legal.css">
</head>
<body>
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="lg-header">
        <div class="lg-wrap">
            <a class="lg-brand" href="index.html"><span aria-hidden="true" class="lg-mark">◆</span> Power<span class="lg-accent">Studio</span></a>
            <a class="lg-back" href="index.html"><span aria-hidden="true">←</span> Back to the website</a>
        </div>
    </header>
    <main id="main" class="lg-main" tabindex="-1">
        <div class="lg-wrap">
            <div class="lg-hero">
                <p class="lg-eyebrow">Power Studio</p>
                <h1>{e(title)}</h1>
                <p class="lg-meta">Last updated: <time>{e(UPDATED)}</time></p>
                <div class="lg-summary"><p>{summary}</p></div>
            </div>
            <div class="lg-grid">
                <nav class="lg-toc" aria-labelledby="toc-h">
                    <h2 id="toc-h">On this page</h2>
                    <ol>{toc}</ol>
                </nav>
                <div class="lg-body">{body}</div>
            </div>
        </div>
    </main>
    <footer class="lg-footer">
        <div class="lg-wrap">
            <p>&copy; {UPDATED[-4:]} Power Studio · Hamilton, Ontario</p>
            <nav aria-label="Legal">
                <ul>{nav}</ul>
            </nav>
        </div>
    </footer>
</body>
</html>
"""


# --------------------------------------------------------------------------
privacy = page("privacy.html", "Privacy Policy",
    "I collect only what I need to answer your enquiry, deliver your website and get paid. "
    "I don't sell your information, I don't use tracking or advertising cookies, and you can ask to see, "
    "correct or delete what I hold at any time.",
    [
        ("who", "Who I am", f"""
<p>Power Studio is run by me, Joshua Power, a sole proprietor in Hamilton, Ontario. I am responsible for the
personal information collected through powerstudiostorefront.com and for following Canada's
<em>Personal Information Protection and Electronic Documents Act</em> (PIPEDA). Questions about privacy come straight to me.</p>
{CONTACT}"""),
        ("collect", "What I collect", """
<ul>
<li><strong>Project enquiry form:</strong> your name, email address, business or project name, the service and demo
you're interested in, and your message.</li>
<li><strong>Order form:</strong> your name, email address, whether you're buying for business or personal purposes,
business name, and (only if you choose to give them) your mailing address and phone number; the design style you
picked, your project notes, whether I may show your finished site in my portfolio, and, for business orders, your
acceptance of the Website Design Agreement with your typed signature and the date and time.</li>
<li><strong>Consent record:</strong> when you tick the privacy box on a form, the date and time you agreed.</li>
<li><strong>Payments:</strong> Stripe processes all payments. Your card details are entered on Stripe's own pages and
never reach this website or me. Stripe tells me the payer's name, email, the amount, and whether the payment succeeded.</li>
<li><strong>Project materials:</strong> the text, images, logo and account access you send me to build your site.</li>
<li><strong>Emails</strong> you send me, and my replies.</li>
</ul>
<p>The site has no analytics, advertising or social media trackers. Like every website, the host's servers keep short-lived
technical logs (such as IP address and browser type) to deliver the site and keep it secure.</p>"""),
        ("use", "How I use it", """
<ul>
<li>To reply to your enquiry and give you a quote.</li>
<li>To process your order, plan and build your website, and support it after launch or under a care plan.</li>
<li>To take payments, issue receipts and process approved refunds.</li>
<li>To keep the business and tax records the law requires.</li>
<li>To show your finished site in my portfolio, only if you said yes in your order.</li>
</ul>
<p>I don't send newsletters or marketing emails, and I never sell, rent or trade your personal information.</p>"""),
        ("consent", "Your consent", f"""
<p>Each form asks you to agree to this policy before it sends, and records when you did. You can withdraw your consent at
any time by emailing {MAIL}. I'll stop using your information for that purpose, except where I must keep records by law
or to finish a project you've paid for.</p>"""),
        ("share", "Who I share it with", f"""
<p>I share personal information only with the services I need to run the business, and only what each one needs:</p>
<ul>
<li><strong>Web3Forms</strong> delivers form submissions to my inbox ({ext("https://web3forms.com/privacy", "Web3Forms privacy policy")}).</li>
<li><strong>Stripe</strong> processes payments and subscriptions ({ext("https://stripe.com/en-ca/privacy", "Stripe privacy policy")}).</li>
<li><strong>Netlify</strong> hosts this website ({ext("https://www.netlify.com/privacy/", "Netlify privacy policy")}).</li>
<li>My <strong>email provider</strong>, which stores the emails we exchange.</li>
<li>Hosting, domain and other providers you choose for your own website, when I set them up for you.</li>
</ul>
<p>Some of these providers store data outside Canada, including in the United States, where it may be subject to local
laws. I may also disclose information when the law requires it.</p>"""),
        ("keep", "How long I keep it", """
<ul>
<li>Enquiries that don't become a project: up to 2 years, then deleted.</li>
<li>Orders, agreements, invoices and payment records: 6 years after the end of the tax year they relate to, as the
Canada Revenue Agency requires.</li>
<li>Project materials and account access: for as long as I build or support your site. I remove access details I no
longer need after handover.</li>
</ul>"""),
        ("protect", "How I protect it", """
<p>I use accounts protected by strong, unique passwords and two-factor authentication, keep devices up to date, and limit
access to your information to myself. No method of storage or transmission is perfectly secure, but I take privacy seriously
and work in security research. If a breach creates a real risk of significant harm to you, I'll notify you and the Office of
the Privacy Commissioner of Canada, as the law requires.</p>"""),
        ("rights", "Your rights", f"""
<p>You can ask to see the personal information I hold about you, have it corrected, or have it deleted when I no longer need
to keep it. Email {MAIL} and I'll respond within 30 days. If you're not satisfied with my answer, you can contact the
{ext("https://www.priv.gc.ca/en/", "Office of the Privacy Commissioner of Canada")}.</p>"""),
        ("age", "Age", "<p>My services are for businesses and adults. Orders must be placed by someone 18 or older.</p>"),
        ("changes", "Changes to this policy", "<p>If I change this policy, I'll post the new version here with a new date. Significant changes that affect how I use information you've already given me will be emailed to you.</p>"),
    ])

terms = page("terms.html", "Terms of Use",
    f"These terms cover your use of this website. Website projects themselves are governed by the {AGREEMENT}, "
    "which you review and accept before you pay.",
    [
        ("about", "About these terms", f"""
<p>This website is operated by Joshua Power, a sole proprietor carrying on business as Power Studio in Hamilton, Ontario.
By using it you agree to these terms. If you order a website, the {AGREEMENT} (and the order record) sets out the
services, price, timeline, payments, refunds and ownership, and takes priority over these terms where they differ.</p>"""),
        ("prices", "Prices and taxes", """
<p>All prices are in Canadian dollars. HST is not charged because I am a small supplier and not registered for HST.
If that changes, the tax will be shown clearly before you pay. Domain fees and other third-party fees are extra and paid at
cost. I may change prices on this site at any time, but the price in your accepted order is the price you pay.</p>"""),
        ("orders", "Orders and payments", """
<ul>
<li>A $99 deposit, paid through Stripe, reserves your project and is credited toward your total. It is non-refundable, as set
out in the <a href="refund-policy.html">Refund Policy</a>.</li>
<li>Your order is confirmed when I email you a copy of the accepted agreement and order record.</li>
<li>Business-purpose orders are accepted online. For personal-purpose orders, nothing is paid online: I email you the agreement
to review first.</li>
<li>Care plans are billed monthly through Stripe and can be cancelled any time.</li>
</ul>"""),
        ("demos", "Demo websites", """
<p>The demo websites linked from this site are samples that show what I can build. Their businesses, names, prices, reviews
and contact details are placeholders, and their forms don't send real bookings or orders. Some demo images are stock photos
used under their own licences.</p>"""),
        ("ip", "Content on this site", """
<p>The text, design and code of this website belong to Power Studio. You're welcome to share links to it, but please don't
copy it to present as your own. Ownership of a website I build for you is covered by the agreement: it passes to you once
your project is paid in full.</p>"""),
        ("links", "Links to other sites", "<p>This site links to the demos, to Stripe for payments and to other services. Those sites have their own terms and privacy policies, and I'm not responsible for their content.</p>"),
        ("liability", "Liability", """
<p>I work to keep this site accurate and available, but it is provided as is, and I don't guarantee it will always be error-free
or online. As far as the law allows, I'm not liable for losses that come from using this website. Nothing in these terms limits
your rights under Ontario consumer protection law.</p>"""),
        ("law", "Governing law", "<p>These terms are governed by the laws of Ontario and the federal laws of Canada that apply there.</p>"),
        ("contact", "Contact", f"<p>Questions about these terms? Email me.</p>{CONTACT}"),
    ])

refunds = page("refund-policy.html", "Refund Policy",
    "The $99 deposit is non-refundable, because it covers the planning and schedule time I commit to your project. "
    "If I cancel or can't deliver, you get it back in full. Care plans can be cancelled any time.",
    [
        ("deposit", "The $99 deposit", """
<p>The $99 deposit reserves your place in my schedule and is credited toward your project total. It is <strong>non-refundable</strong>,
as it covers the planning, scheduling and development time committed to your project. You agree to this when you accept the
Website Design Agreement at checkout.</p>"""),
        ("mine", "If I cancel", "<p>If I cancel your project or am unable to deliver it, I refund your deposit in full, along with any other payments for work not delivered.</p>"),
        ("yours", "If you cancel", f"""
<p>You can cancel your project at any time by email. Requests for a refund of payments other than the deposit are reviewed case by
case, based on the work completed up to that point. I'll reply with a clear breakdown within 5 business days.</p>"""),
        ("care", "Monthly care plans", """
<ul>
<li>Care plans are billed monthly through Stripe and can be cancelled any time, through the Stripe billing portal or by email.</li>
<li>Cancelling stops future charges. Your plan keeps running until the end of the month you've paid for.</li>
<li>Partial months aren't refunded, and unused edit time doesn't carry over.</li>
<li>I give 30 days' written notice before any price change.</li>
</ul>"""),
        ("addons", "Add-ons and third-party fees", "<p>Add-ons are part of your project total and follow the same rules as the project. Domain registration and other third-party fees are paid to those providers, and their own refund terms apply.</p>"),
        ("how", "How refunds are paid", f"<p>Approved refunds go back to your original payment method through Stripe. They usually appear within 5 to 10 business days, depending on your bank. To ask about a refund, email {MAIL} with your order number.</p>"),
        ("law", "Your legal rights", f"<p>Nothing in this policy limits any right you have under Ontario consumer protection law, including any right to cancel or to receive a refund. The full terms are in the {AGREEMENT}.</p>"),
    ])

cookies = page("cookies.html", "Cookie Policy",
    "This site doesn't use analytics, advertising or tracking cookies, so there's nothing to opt out of. "
    "It only remembers your cart on your own device.",
    [
        ("used", "What this site stores", """
<div class="lg-table-wrap"><table class="lg-table">
<caption class="sr-only">Storage used by this website</caption>
<thead><tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">Purpose</th><th scope="col">How long</th></tr></thead>
<tbody>
<tr><td><code>ps_cart</code></td><td>Local storage (strictly necessary)</td><td>Remembers the items in your cart so they're still there if you reload the page.</td><td>Until you check out, empty your cart or clear your browser data</td></tr>
</tbody></table></div>
<p>It stays on your device and is never sent to me or anyone else. Strictly necessary storage doesn't need your consent under Canadian
law, but you can still clear it at any time in your browser settings.</p>"""),
        ("none", "What this site doesn't use", "<p>No Google Analytics, no advertising or social media pixels, no fingerprinting and no third-party fonts or embeds. If I ever add anything like that, I'll ask for your consent first and update this page.</p>"),
        ("third", "Other websites", f"""
<p>When you choose to pay, you're taken to Stripe's checkout page, which uses its own cookies to process the payment securely and prevent fraud
({ext("https://stripe.com/en-ca/cookie-settings", "Stripe cookie settings")}). The demo websites I link to are separate sites with their own cookie notices.</p>"""),
        ("contact", "Questions", f"<p>Email {MAIL}. See the <a href=\"privacy.html\">Privacy Policy</a> for how I handle personal information.</p>"),
    ])

access = page("accessibility.html", "Accessibility",
    "I want everyone to be able to use this website, including people who use a keyboard, a screen reader, "
    "magnification or voice control. If anything gets in your way, email me and I'll fix it or help you another way.",
    [
        ("goal", "My goal", """
<p>This site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA, and I build client websites to the
same standard. That's also what Ontario's <em>Accessibility for Ontarians with Disabilities Act</em> (AODA) expects of public websites.</p>"""),
        ("done", "What I've done", """
<ul>
<li>Every feature works with a keyboard alone, with a visible focus outline and a "Skip to content" link.</li>
<li>Text and controls meet WCAG contrast ratios, and links in paragraphs are underlined.</li>
<li>The cart and checkout are announced as dialogs, keep keyboard focus inside while open, close with Escape and return focus where you were.</li>
<li>Every form field has a visible label, errors are explained in text, and status messages are announced to screen readers.</li>
<li>Images have text alternatives, and decorative images are hidden from screen readers.</li>
<li>Pages work at 400% zoom and on small screens, and respect your "reduce motion" setting.</li>
<li>Pages are checked with automated testing (axe) and by hand with a keyboard.</li>
</ul>"""),
        ("limits", "Known limitations", """
<ul>
<li>Payments happen on Stripe's checkout, which Stripe builds and maintains.</li>
<li>The demo websites are separate sites. I work to keep them accessible too, but they may change more often while I develop them.</li>
</ul>"""),
        ("help", "Feedback and other formats", f"""
<p>If you have trouble using any part of this site, or would like the agreement or a policy in another format, email {MAIL}.
Tell me the page and what happened. I'll reply within 2 business days, and I can take your order or enquiry entirely by email if that's easier.</p>"""),
    ])

for name, content in {"privacy.html": privacy, "terms.html": terms, "refund-policy.html": refunds,
                      "cookies.html": cookies, "accessibility.html": access}.items():
    (ROOT / name).write_text(content, encoding="utf-8")
print("Built privacy, terms, refund-policy, cookies, accessibility")
