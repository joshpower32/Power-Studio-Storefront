# Power Studio — Freelancer Storefront (Joshua's own sales site)

The site that ties the whole framework library together: it **showcases your demos**, sells
your **web packages** with clear pricing and recurring **care plans**, and takes
**deposits** (Stripe / PayPal / e-Transfer). Dark + gold theme. Pure HTML/CSS/JS, hosts free
on GitHub Pages.

This is *your* storefront — the one you send to leads on Facebook, LinkedIn, and Indeed.

## Everything is data-driven (easy to extend)

All content lives in arrays at the top of `app.js`:

| Array | Controls |
|-------|----------|
| `PORTFOLIO` | The demo "websites I can build" cards. **Add a framework = add one entry** (name, url, desc, tags, preview URL). |
| `PACKAGES` | The 3 website price tiers (name, price, features, `featured`). |
| `ADDONS` | The add-on price list. |
| `CARE` | Monthly care plans. |

## Pricing (CAD) — chosen to be competitive locally *and* sustainable

**Websites:** Starter **$599** · Business **$1,199** (most popular) · Commerce/Premium **$2,400+**
**Care plans (recurring):** Basic **$29/mo** · Plus **$59/mo** · Pro **$99/mo**

Why this works: it sits well below agency rates ($3k–10k) so local SMBs say yes, while the
**care plans create recurring revenue**. Adjust any number in the arrays as you grow.

## Take real payments (3 steps)

In `CONFIG` at the top of `app.js`:
1. **Stripe** — create a [Payment Link](https://stripe.com/payments/payment-links) for your
   deposit and paste it into `stripeLink`. (Recommended — real card payments, no PCI work.)
2. **PayPal** — set `paypalLink` to your PayPal.Me URL.
3. **e-Transfer** — set `etransferEmail`; the modal shows send-to instructions.

Adjust the booking `deposit` amount too. Balance is invoiced as the project progresses.

## Wire up the contact form (Web3Forms — already coded)

The form + the deposit checkout submit through **Web3Forms** so leads email you
instantly. To turn it on:
1. Go to [web3forms.com](https://web3forms.com), enter `josh@powerstudiostorefront.com`, and copy the
   **access key** they email you (free, takes ~30 seconds).
2. Paste it into `CONFIG.web3formsKey` at the top of `app.js`.

That's it — submissions then arrive at your inbox. **Phone alerts:** turn on push
notifications for that email account on your phone and you'll be pinged the moment a lead
comes in (no SMS service needed). Until the key is set, the form falls back to opening your
email app so no lead is ever lost.

## Personalise

- Brand/colours: `:root` tokens in `styles.css`; `Power Studio` name + contact info in
  `index.html` (header, hero, about, contact, footer).
- Swap the about portrait with `aboutPortraitImage` in `CONFIG`; demo thumbnails come from each
  item's `preview` URL (or set an `image:`).

## Local preview

```bash
python3 -m http.server 5560   # then open http://localhost:5560
```
