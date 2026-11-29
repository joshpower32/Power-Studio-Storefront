# Power Studio — Freelancer Storefront (Joshua's own sales site)

The site that ties the whole framework library together: it **showcases your demos**, sells
your **web packages** with clear pricing and recurring **care plans**, and takes
deposits through **Stripe Payment Links**. Dark + gold theme. Pure HTML/CSS/JS, hosts free as a
static site (Netlify config included).

This is *your* storefront — the one you send to leads on Facebook, LinkedIn, and Indeed.

## Everything is data-driven (easy to extend)

All content lives in arrays at the top of `app.js`:

| Array | Controls |
|-------|----------|
| `PORTFOLIO` | The demo "websites I can build" cards. **Add a framework = add one entry** (name, url, desc, tags, preview URL). |
| `PACKAGES` | The website package (name, price, features). |
| `ADDONS` | The add-on price list. |
| `CARE` | Monthly care plans. |

## Pricing (CAD)

**Website:** $699 flat · **Deposit:** $99 · **Care plans:** $29 / $59 / $99 per month
Add-ons are in `ADDONS`. When you change a price, update the matching Stripe Payment Link too.

## Payments

Customers pay through Stripe Payment Links: `CONFIG.stripeDepositLink` for the deposit, and
an optional `stripeLink` on each care plan. Order details are emailed to you through Web3Forms.
Turn on receipts and payment notifications in Stripe.

## Wire up the contact form (Web3Forms — already coded)

The form + checkout orders submit through **Web3Forms** so leads email you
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
