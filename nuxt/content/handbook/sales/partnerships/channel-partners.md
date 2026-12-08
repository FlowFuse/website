---
title: "Channel Partners"
navigation:
  order: 2
---

# Channel Partners

Channel partners — **resellers, referrers, and system integrators** — extend
FlowFuse's reach **commercially**. There's no device to certify, so this is a lighter
motion than the [hardware partnership](/handbook/sales/partnerships/hardware-partners/):
it's governed by agreements and fees rather than a staged technical process. Here are
[our standard terms](https://docs.google.com/document/d/1BVls7LEC1CBQ6wlrb8GeWSYr2vj9fMqgdsWiWLoQZOY/edit){rel="nofollow"}.

## Reseller partnerships

Resellers buy FlowFuse from us and resell it to their own customers. Reseller partnerships cover **Enterprise subscriptions only**; self-service and non-Enterprise plans are not resold through partners. Terms are set in the [Reseller Agreement](https://docs.google.com/document/d/1O9n33wL-AIpTkmRNCwFIB46Gf3_wFmoc2iNGs0M4ri8/edit?tab=t.0). After signing, partners get access to the [Deal Registration Form](https://docs.google.com/document/d/16_ebDfXdC9tenUOhOA5-sTDnJBN2aqTZ4vmqmfJ7v9I) to register opportunities.

### Partner discounts

Resellers earn a discount instead of a referral fee. The discount is calculated on the **net price**: list price less any discounts or credits given to the end customer. This rewards partners for holding the customer's price. FlowFuse confirms the deal type when it approves the deal registration.

| Deal type | When it applies | Discount off net price |
| --- | --- | --- |
| Direct (Partner Sourced) | The partner found and registered the opportunity, and FlowFuse was not already pursuing it | 20% |
| Indirect (Co-Sell) | FlowFuse identified the opportunity or is actively involved in the sale | 15% |

- The discount applies for the first 24 months from the end customer's first order with FlowFuse on any plan, whether bought directly or through a partner. This includes upsells and renewals in that period. Renewals after month 24 have no partner discount unless agreed otherwise in writing.
- No discount applies to unregistered or unapproved deals, self-service purchases, or internal-use licenses.
- Reseller deals do not earn a referral fee. The discount is the partner's full compensation.

### Invoicing resellers

We invoice the reseller once per order, with the partner discount already deducted. There is no quarterly calculation and no invoice from the partner.

1. Create the deal in HubSpot and associate both companies: the partner with the **Reseller** label and the end customer with the **End-user** label.
2. Set the two partner deal properties:
    - **Partner deal type:** Direct (Partner Sourced), Indirect (Co-Sell) or None. The deal type sets the rate; any agreed exception goes in the deal notes and the Order Form.
    - **Partner discount end date:** 24 months after the end customer's first FlowFuse order on any plan. No partner discount applies to invoices after this date.
3. Keep the deal amount at the net price: list price less any customer discount, before the partner discount. This is the ARR figure.
4. Build the invoice to the reseller:
    - Recipient: the partner's billing contact and company, not the end customer. HubSpot may prefill the Primary company, so check this every time.
    - Product lines at list price, with any customer discount entered as a discount on the product line. This makes the invoice subtotal the net price.
    - Check the deal's **Partner discount end date**. If the invoice date is after it, no partner discount applies.
    - The partner discount in the invoice-level discount field: choose **percentage**, enter 20 or 15 based on the deal's **Partner deal type**, and label it `Partner discount: Direct (Partner Sourced) 20%` or `Partner discount: Indirect (Co-Sell) 15%`. HubSpot then applies it to the net price.
    - First lines of Comments, above the bank details: `End customer: <Customer>` and `Subscription term: <start> to <end>`.
    - PO number, if the partner sends one.
5. Invoices are in USD unless another currency is agreed in the Order Form.

**Example:** an Indirect (Co-Sell) deal for 3 FlowFuse Edge instances at EUR 25,500 list, with a EUR 6,500 customer credit:

| Line | Amount |
| --- | --- |
| FlowFuse Edge - Small - Self-hosted (3 x EUR 8,500) | EUR 25,500 |
| Customer discount: year-1 transition credit | (EUR 6,500) |
| Net price | EUR 19,000 |
| Partner discount: Indirect (Co-Sell) 15% of net price | (EUR 2,850) |
| **Total due from partner** | **EUR 16,150** |

### How partner deals are recorded

Revenue is booked at list price. Customer discounts and partner discounts are recorded in separate contra-revenue accounts, so both stay visible on the P&L.

| Account | Example |
| --- | --- |
| Revenue (list price) | EUR 25,500 |
| Less: customer discounts | (EUR 6,500) |
| Less: partner discounts | (EUR 2,850) |
| Net revenue | EUR 16,150 |

## Referral partner fees

Referral partners introduce opportunities, and FlowFuse runs the sale and invoices the customer directly. Referral fees apply only to these deals, never to resold deals, which earn the partner discount above.

Fees are paid quarterly for closed-won deals attributed to a referral partner, in line with the applicable partnership agreement. In the first week after the quarter:

1. Pull closed-won deals with a Referral-labelled company from HubSpot.
2. Calculate fees by applying the rates in the partnership agreement to each deal's value.
3. Confirm the figures with the partner in writing and request an invoice.
4. Send the partner's invoice to billing. Fees are paid within 30 days of FlowFuse receiving the customer's payment.

## System integrators

FlowFuse also continues to build its partner channel by working with strategic System Integrators.

When there's interest in becoming a partner FlowFuse requires a project to collaborate on jointly. Implementation projects structure the partnership and learning on both sides.

Please [contact us](/partners/) to discuss and complete an agreement.
