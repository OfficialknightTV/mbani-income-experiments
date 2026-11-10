# Shopify florist delivery-date audit

The [buyer’s public brief](https://community.shopify.com/t/help-adapting-existing-product-delivery-pickup-calendar-on-shopify-basic/708167) asks for one overall quote to preserve the existing delivery and collection calendar on an unpublished theme. The buyer wants dates validated, saved to orders, and shown on customer and staff emails and packing slips. Other providers have replied. A current award and a budget are unconfirmed.

Run `node --test date-rule.test.mjs` from this directory with Node.js 24. The fictional fixture takes the store-local calendar date as an input and assumes one date per order, calendar-day preparation periods, and configured values between 0 and 365 days. A cart with one- and three-day items on November 10 requires November 13 or later. Removing the three-day item moves the minimum to November 11. The store’s actual timezone, cutoff, closed days, preparation rules, and allowed date range need confirmation.

## Evidence to collect on an approved test store

| Check | Evidence required |
|---|---|
| Mixed preparation times | A short- and long-prep product together use the stricter date. Removing the long-prep product updates the allowed date. Test one day before the threshold and the threshold itself. |
| Missing and invalid selections | The buyer can correct the selection on mobile and desktop. Each supported checkout route blocks or explicitly handles missing and invalid dates. |
| Shipping and collection | Each compatible choice reaches the order. The agreed behavior for a mismatch between the calendar and checkout is visible before order completion. |
| Cart and accelerated checkout | Test ordinary cart checkout, Buy Now, and Shop Pay separately. Record where an accelerated path skips the theme’s cart and whether the chosen method and date survive. |
| Fulfilment handoff | The same sample date appears on the test order and in the agreed customer email, staff email, and packing slip. |

Shopify documents [line-item properties](https://shopify.dev/docs/api/liquid/objects/line_item#properties) as one way to capture fields inside the product form. The [checkout validation documentation](https://shopify.dev/docs/api/functions/latest/cart-and-checkout-validation) says accelerated checkout can skip theme-set cart attributes. [Shopify Functions availability](https://shopify.dev/docs/apps/build/functions) distinguishes App Store apps from custom apps on Plus. A theme preview alone cannot prove the checkout routes. Shopify’s [test order guide](https://help.shopify.com/en/manual/checkout-settings/test-orders) says customers cannot place live orders while payment providers are in test mode, so the proposed test uses an isolated store or a separately agreed method.

## Draft public reply

> Hi, is the delivery calendar work still open? I built a small local test for the mixed-preparation rule. A one-day item plus a three-day item requires the later date, and the test also covers removing the slowest item and rejecting missing or invalid dates.
>
> Before quoting the whole fix, could you confirm whether the existing calendar stores its date on each product line, on the cart, or through Pickeasy? If you’re open to a separate US$50 diagnostic, I can review the relevant unpublished theme snippets and return a written map of where the date is captured, which checkout paths need a test, and what would be required for one fixed repair quote. The diagnostic scope is a code review and test plan. Test orders, publishing, and app or checkout changes would need separate agreement.

This reply is unsent. The buyer requested one quote for the entire job, so a separate diagnostic is an offer they may decline. No Shopify store, checkout, app configuration, payment, or order was accessed. The fixture verifies calendar arithmetic only.
